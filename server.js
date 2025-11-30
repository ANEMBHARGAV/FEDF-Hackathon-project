// Backend Server with Express and SQLite
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite Database
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Database connection error:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize Database Tables
function initializeDatabase() {
  db.serialize(() => {
    // Users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        userType TEXT NOT NULL,
        email TEXT,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Submissions table
    db.run(`
      CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        userId INTEGER NOT NULL,
        projectId TEXT NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        status TEXT DEFAULT 'pending',
        submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES users(id)
      )
    `);

    // Assignments table
    db.run(`
      CREATE TABLE IF NOT EXISTS assignments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        teacherId INTEGER NOT NULL,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        dueDate TEXT NOT NULL,
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (teacherId) REFERENCES users(id)
      )
    `);

    // Assignment Submissions table (tracks which students submitted what)
    db.run(`
      CREATE TABLE IF NOT EXISTS assignment_submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        assignmentId INTEGER NOT NULL,
        studentId INTEGER NOT NULL,
        submissionText TEXT NOT NULL,
        submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        grade INTEGER,
        feedback TEXT,
        status TEXT DEFAULT 'submitted',
        FOREIGN KEY (assignmentId) REFERENCES assignments(id),
        FOREIGN KEY (studentId) REFERENCES users(id)
      )
    `);

    // Projects table
    db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        dueDate TEXT NOT NULL,
        status TEXT DEFAULT 'active',
        createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
        updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('Database tables initialized');
  });
}

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password, userType, email } = req.body;

    // Validation
    if (!username || !password || !userType) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (username.length < 2) {
      return res.status(400).json({ error: 'Username must be at least 2 characters' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    db.run(
      `INSERT INTO users (username, password, userType, email) VALUES (?, ?, ?, ?)`,
      [username, hashedPassword, userType, email || null],
      function (err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Username already exists' });
          }
          return res.status(500).json({ error: 'Registration failed' });
        }

        // Generate token
        const token = jwt.sign(
          { id: this.lastID, username, userType },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          success: true,
          message: 'Registration successful',
          token,
          user: { id: this.lastID, username, userType }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password, userType } = req.body;

    if (!username || !password || !userType) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    db.get(
      `SELECT * FROM users WHERE username = ? AND userType = ?`,
      [username, userType],
      async (err, user) => {
        if (err) {
          return res.status(500).json({ error: 'Server error' });
        }

        if (!user) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
          return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign(
          { id: user.id, username: user.username, userType: user.userType },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          success: true,
          message: 'Login successful',
          token,
          user: { id: user.id, username: user.username, userType: user.userType }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all users
app.get('/api/users', (req, res) => {
  db.all(`SELECT id, username, userType, email, createdAt FROM users`, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Server error' });
    }
    res.json(rows);
  });
});

// ==================== SUBMISSION ROUTES ====================

// Create submission
app.post('/api/submissions', (req, res) => {
  try {
    const { userId, projectId, title, description } = req.body;

    if (!userId || !projectId || !title || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    db.run(
      `INSERT INTO submissions (userId, projectId, title, description) VALUES (?, ?, ?, ?)`,
      [userId, projectId, title, description],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to create submission' });
        }

        res.json({
          success: true,
          message: 'Submission created',
          id: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get submissions by user
app.get('/api/submissions/:userId', (req, res) => {
  const { userId } = req.params;

  db.all(
    `SELECT * FROM submissions WHERE userId = ? ORDER BY submittedAt DESC`,
    [userId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Update submission
app.put('/api/submissions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    db.run(
      `UPDATE submissions SET title = ?, description = ?, status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
      [title, description, status, id],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to update submission' });
        }

        res.json({
          success: true,
          message: 'Submission updated'
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete submission
app.delete('/api/submissions/:id', (req, res) => {
  const { id } = req.params;

  db.run(`DELETE FROM submissions WHERE id = ?`, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete submission' });
    }

    res.json({
      success: true,
      message: 'Submission deleted'
    });
  });
});

// ==================== ASSIGNMENT ROUTES ====================

// Create assignment
app.post('/api/assignments', (req, res) => {
  try {
    const { teacherId, title, description, dueDate } = req.body;

    if (!teacherId || !title || !description || !dueDate) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    db.run(
      `INSERT INTO assignments (teacherId, title, description, dueDate) VALUES (?, ?, ?, ?)`,
      [teacherId, title, description, dueDate],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to create assignment' });
        }

        res.json({
          success: true,
          message: 'Assignment created',
          id: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all assignments
app.get('/api/assignments', (req, res) => {
  db.all(
    `SELECT a.*, u.username as teacherName FROM assignments a 
     LEFT JOIN users u ON a.teacherId = u.id 
     ORDER BY a.createdAt DESC`,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Get assignments by teacher
app.get('/api/assignments/teacher/:teacherId', (req, res) => {
  const { teacherId } = req.params;

  db.all(
    `SELECT * FROM assignments WHERE teacherId = ? ORDER BY createdAt DESC`,
    [teacherId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Update assignment
app.put('/api/assignments/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, dueDate } = req.body;

    db.run(
      `UPDATE assignments SET title = ?, description = ?, dueDate = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
      [title, description, dueDate, id],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to update assignment' });
        }

        res.json({
          success: true,
          message: 'Assignment updated'
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete assignment
app.delete('/api/assignments/:id', (req, res) => {
  const { id } = req.params;

  db.run(`DELETE FROM assignments WHERE id = ?`, [id], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete assignment' });
    }

    res.json({
      success: true,
      message: 'Assignment deleted'
    });
  });
});

// ==================== ASSIGNMENT SUBMISSION ROUTES ====================

// Submit assignment
app.post('/api/assignment-submissions', (req, res) => {
  try {
    const { assignmentId, studentId, submissionText } = req.body;

    if (!assignmentId || !studentId || !submissionText) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    db.run(
      `INSERT INTO assignment_submissions (assignmentId, studentId, submissionText) VALUES (?, ?, ?)`,
      [assignmentId, studentId, submissionText],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to submit assignment' });
        }

        res.json({
          success: true,
          message: 'Assignment submitted',
          id: this.lastID
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get submissions for an assignment
app.get('/api/assignment-submissions/assignment/:assignmentId', (req, res) => {
  const { assignmentId } = req.params;

  db.all(
    `SELECT asub.*, u.username as studentName FROM assignment_submissions asub
     LEFT JOIN users u ON asub.studentId = u.id
     WHERE asub.assignmentId = ? ORDER BY asub.submittedAt DESC`,
    [assignmentId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Get submissions for a student
app.get('/api/assignment-submissions/student/:studentId', (req, res) => {
  const { studentId } = req.params;

  db.all(
    `SELECT asub.*, a.title as assignmentTitle, a.dueDate FROM assignment_submissions asub
     LEFT JOIN assignments a ON asub.assignmentId = a.id
     WHERE asub.studentId = ? ORDER BY asub.submittedAt DESC`,
    [studentId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Update assignment submission (grade/feedback)
app.put('/api/assignment-submissions/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { grade, feedback, status } = req.body;

    db.run(
      `UPDATE assignment_submissions SET grade = ?, feedback = ?, status = ? WHERE id = ?`,
      [grade, feedback, status, id],
      function (err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to update submission' });
        }

        res.json({
          success: true,
          message: 'Submission updated'
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all students for an assignment (for grading)
app.get('/api/assignments/:assignmentId/students', (req, res) => {
  const { assignmentId } = req.params;

  db.all(
    `SELECT DISTINCT u.id, u.username FROM users u
     WHERE u.userType = 'student'
     ORDER BY u.username`,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// ==================== PROJECT ROUTES ====================

// Get all projects
app.get('/api/projects', (req, res) => {
  db.all(
    `SELECT * FROM projects ORDER BY createdAt DESC`,
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      res.json(rows);
    }
  );
});

// Get project by ID
app.get('/api/projects/:id', (req, res) => {
  const { id } = req.params;

  db.get(
    `SELECT * FROM projects WHERE id = ?`,
    [id],
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Server error' });
      }
      if (!row) {
        return res.status(404).json({ error: 'Project not found' });
      }
      res.json(row);
    }
  );
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
