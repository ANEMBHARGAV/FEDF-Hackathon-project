# Testing Guide - Assignment & Submission Feature

## Quick Start Testing

### Test 1: Create Assignment and View in Student Dashboard

**Steps:**
1. Open Admin Dashboard
2. Click "New Assignment" button
3. Fill in form:
   - Title: "React Basics Project"
   - Description: "Build a simple React counter app with increment and decrement buttons"
   - Due Date: Select any future date
4. Click "Create Assignment"
5. You should see success toast: "Assignment created successfully! 🎉"
6. Assignment appears in the list with "1 submissions" badge (initially 0)

**Verify in Student Dashboard:**
1. Open Student Dashboard
2. Scroll to "Your Assignments" section
3. Verify "React Basics Project" appears with:
   - Description displayed
   - Due date shown
   - "Active" badge
   - "Submit This Project" button

---

### Test 2: Submit Assignment from Student Dashboard

**Steps:**
1. In Student Dashboard, find the assignment you created
2. Click "Submit This Project" button
3. Modal opens with form
4. Fill in submission:
   - Select Assignment: "React Basics Project"
   - Submission Details: "I created a counter app using React hooks with increment and decrement functionality"
5. Click "Submit"
6. Success toast: "Assignment submitted successfully! 🎉"

**Verify Submission:**
1. Scroll down to "Your Submissions" section
2. Verify submission appears with:
   - Assignment title
   - Submission date
   - "⏳ Pending" status badge
   - Your submission text
   - Edit and Delete buttons

---

### Test 3: View Submissions in Admin Dashboard

**Steps:**
1. Go back to Admin Dashboard
2. Find the assignment you created ("React Basics Project")
3. Look for submission count badge (should show "1 submissions")
4. Expand the submission list within the card
5. Verify you can see:
   - Student name (if available)
   - Submission date
   - Preview of submission text
   - "Pending" status badge

---

### Test 4: Edit Submission

**Steps:**
1. In Student Dashboard, find your submission
2. Click "Edit" button
3. Modal opens with current submission data
4. Modify the submission text
5. Click "Update"
6. Success toast: "Submission updated successfully! ✨"

**Verify:**
1. Submission text is updated in "Your Submissions"
2. Go to Admin Dashboard
3. Verify updated text appears in submission preview

---

### Test 5: Multiple Assignments

**Steps:**
1. In Admin Dashboard, create 3 more assignments:
   - "JavaScript Fundamentals" - Due: 2025-12-20
   - "CSS Styling Challenge" - Due: 2025-12-25
   - "API Integration" - Due: 2026-01-05

2. Go to Student Dashboard
3. Verify all 4 assignments appear in "Your Assignments"

**Submit to Multiple:**
1. Submit to "JavaScript Fundamentals"
2. Submit to "CSS Styling Challenge"
3. Do NOT submit to "API Integration"

**Verify in Admin:**
1. Check each assignment card
2. Verify submission counts:
   - "React Basics Project": 1 submission
   - "JavaScript Fundamentals": 1 submission
   - "CSS Styling Challenge": 1 submission
   - "API Integration": 0 submissions

---

### Test 6: Delete Assignment

**Steps:**
1. In Admin Dashboard, find "API Integration" assignment
2. Click "Delete" button
3. Assignment is removed from list

**Verify:**
1. Go to Student Dashboard
2. "API Integration" no longer appears in "Your Assignments"

---

### Test 7: Edit Assignment

**Steps:**
1. In Admin Dashboard, find "React Basics Project"
2. Click "Edit" button
3. Form appears with current data
4. Change title to "Advanced React Project"
5. Change description to "Build a React app with state management and API calls"
6. Click "Update Assignment"
7. Success toast: "Assignment updated successfully! ✨"

**Verify:**
1. Assignment list shows updated title
2. Go to Student Dashboard
3. Assignment shows updated title and description
4. Existing submission is still linked to the assignment

---

### Test 8: Data Persistence

**Steps:**
1. Create an assignment in Admin Dashboard
2. Submit to it in Student Dashboard
3. Refresh the page (F5)
4. Go to Admin Dashboard
5. Verify assignment still exists

**Verify:**
1. Go to Student Dashboard
2. Verify assignment still appears
3. Verify submission still appears
4. Verify submission is still linked to correct assignment

---

### Test 9: Submission Status Tracking

**Steps:**
1. In Student Dashboard, submit to multiple assignments
2. For each assignment, verify:
   - Assignment shows "✓ Submitted" badge
   - Button changes to "Update Submission"

**Verify:**
1. Edit one submission
2. Verify badge and button text remain the same
3. Delete one submission
4. Verify badge disappears
5. Button changes back to "Submit Assignment"

---

### Test 10: Form Validation

**Test in Admin Dashboard:**
1. Click "New Assignment"
2. Try to submit with empty fields
3. Verify error messages appear:
   - "Title is required"
   - "Description is required"
   - "Due date is required"
4. Fill title with "Hi" (too short)
5. Verify error: "Title must be at least 5 characters"
6. Fill description with "Short" (too short)
7. Verify error: "Description must be at least 10 characters"

**Test in Student Dashboard:**
1. Click "Submit Assignment"
2. Try to submit without selecting assignment
3. Verify error: "Please select a project"
4. Try to submit with empty submission text
5. Verify error: "Submission details cannot be empty"
6. Fill with "Hi" (too short)
7. Verify error: "Submission must be at least 10 characters"

---

## Expected Behavior Summary

| Action | Expected Result |
|--------|-----------------|
| Create Assignment | Appears in Admin list and Student dashboard |
| Submit Assignment | Appears in Student submissions and Admin dashboard |
| Edit Assignment | Changes reflected in both dashboards |
| Delete Assignment | Removed from both dashboards |
| Edit Submission | Changes reflected in both dashboards |
| Delete Submission | Removed from Student submissions and Admin dashboard |
| Refresh Page | All data persists |
| Multiple Submissions | Each linked to correct assignment |
| Form Validation | Errors shown for invalid input |

---

## Troubleshooting

### Assignment not appearing in Student Dashboard
- Check browser console for errors
- Verify localStorage has "assignments" key
- Try refreshing the page
- Check that assignment was created successfully (toast message)

### Submission not appearing in Admin Dashboard
- Verify submission was created successfully (toast message)
- Check that assignment ID matches
- Try refreshing the page
- Check browser localStorage for "assignmentSubmissions" key

### Data not persisting after refresh
- Check browser localStorage is enabled
- Check for any console errors
- Verify localStorage keys exist in DevTools
- Try clearing cache and refreshing

### Submission linked to wrong assignment
- Verify assignment ID is correct in localStorage
- Check that assignment selection in form is correct
- Try editing submission to verify correct assignment

---

## Browser DevTools Verification

### Check localStorage:
1. Open DevTools (F12)
2. Go to Application tab
3. Click LocalStorage
4. Look for these keys:
   - `assignments` - Array of assignment objects
   - `assignmentSubmissions` - Array of submission objects
   - `submissions` - Legacy submission data

### Check Console:
1. Open DevTools Console
2. Type: `JSON.parse(localStorage.getItem('assignments'))`
3. Verify assignments array is populated
4. Type: `JSON.parse(localStorage.getItem('assignmentSubmissions'))`
5. Verify submissions array is populated

---

## Performance Notes

- All operations are instant (no API calls)
- Data is stored in browser localStorage
- Maximum ~5MB storage available
- Suitable for development and testing
- Ready for backend integration

---

## Next Steps

After testing:
1. Verify all test cases pass
2. Check browser console for any errors
3. Test with different user roles (if available)
4. Plan backend integration
5. Set up API endpoints for production
