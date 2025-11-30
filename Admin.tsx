import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import {
  Plus,
  Users,
  FileText,
  TrendingUp,
  Calendar,
  Search,
  MoreVertical,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

const Admin = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);

  const stats = [
    { label: "Total Students", value: "45", icon: Users, trend: "+5" },
    { label: "Active Projects", value: "12", icon: FileText, trend: "+3" },
    { label: "Avg. Completion", value: "87%", icon: TrendingUp, trend: "+12%" },
    { label: "Pending Reviews", value: "28", icon: AlertCircle, trend: "-8" },
  ];

  const projects = [
    {
      id: 1,
      title: "Web Development Project",
      students: 16,
      dueDate: "2025-12-15",
      completionRate: 68,
      status: "active",
    },
    {
      id: 2,
      title: "Research Paper Analysis",
      students: 12,
      dueDate: "2025-12-10",
      completionRate: 82,
      status: "active",
    },
    {
      id: 3,
      title: "Mobile App Design",
      students: 18,
      dueDate: "2025-11-28",
      completionRate: 100,
      status: "completed",
    },
  ];

  const recentActivity = [
    {
      student: "Sarah Johnson",
      action: "submitted review",
      project: "Web Development Project",
      time: "2 hours ago",
    },
    {
      student: "Mike Chen",
      action: "completed task",
      project: "Research Paper Analysis",
      time: "4 hours ago",
    },
    {
      student: "Emma Davis",
      action: "uploaded file",
      project: "Mobile App Design",
      time: "5 hours ago",
    },
  ];

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Assignment created successfully!");
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Teacher{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">Dashboard</span>
            </h1>
            <p className="text-muted-foreground">Manage assignments and monitor student progress</p>
          </div>
          <Button
            className="bg-gradient-primary hover:opacity-90 shadow-hover"
            onClick={() => setShowCreateForm(!showCreateForm)}
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Assignment
          </Button>
        </div>

        {/* Create Assignment Form */}
        {showCreateForm && (
          <Card className="mb-8 bg-card border-border animate-fade-in">
            <CardHeader>
              <CardTitle>Create New Assignment</CardTitle>
              <CardDescription>Set up a new peer review assignment for your students</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateAssignment} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Assignment Title</Label>
                    <Input id="title" placeholder="e.g., Web Development Project" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dueDate">Due Date</Label>
                    <Input id="dueDate" type="date" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the assignment objectives and requirements..."
                    className="min-h-[100px] resize-none"
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="teamSize">Team Size</Label>
                    <Input id="teamSize" type="number" placeholder="e.g., 4" min="2" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reviewsRequired">Reviews Required per Student</Label>
                    <Input id="reviewsRequired" type="number" placeholder="e.g., 3" min="1" required />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="submit" className="bg-gradient-primary hover:opacity-90">
                    Create Assignment
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowCreateForm(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-hover transition-shadow bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <Badge variant="outline" className={stat.trend.startsWith("+") ? "text-success" : "text-muted-foreground"}>
                    {stat.trend}
                  </Badge>
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Tabs defaultValue="projects" className="space-y-6">
              <TabsList className="bg-muted">
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="students">Students</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
              </TabsList>

              <TabsContent value="projects" className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input placeholder="Search projects..." className="pl-9" />
                  </div>
                </div>

                {projects.map((project) => (
                  <Card key={project.id} className="hover:shadow-hover transition-shadow bg-card border-border">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              {project.students} students
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              Due {new Date(project.dueDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={project.status === "completed" ? "default" : "outline"}
                            className={project.status === "completed" ? "bg-success text-white" : ""}
                          >
                            {project.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Completion Rate</span>
                          <span className="font-medium">{project.completionRate}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-primary transition-all"
                            style={{ width: `${project.completionRate}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1">
                          View Details
                        </Button>
                        <Button size="sm" className="flex-1 bg-gradient-primary hover:opacity-90">
                          Manage
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="students">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Student Overview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center py-8">
                      Student management features coming soon...
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics">
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle>Analytics & Reports</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center py-8">
                      Analytics dashboard coming soon...
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="border-l-2 border-primary pl-4 py-2">
                    <p className="font-medium text-sm">{activity.student}</p>
                    <p className="text-sm text-muted-foreground">
                      {activity.action} in {activity.project}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-primary text-white border-0">
              <CardContent className="p-6 space-y-4">
                <CheckCircle2 className="w-12 h-12" />
                <h3 className="text-xl font-bold">Resources</h3>
                <p className="text-sm opacity-90">
                  Access teaching guides, rubrics, and best practices for peer review assignments.
                </p>
                <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                  View Resources
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
