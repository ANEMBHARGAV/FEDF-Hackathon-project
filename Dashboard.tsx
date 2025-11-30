import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import {
  FileText,
  MessageSquare,
  Clock,
  CheckCircle2,
  AlertCircle,
  Users,
  Calendar,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";

const Dashboard = () => {
  const projects = [
    {
      id: 1,
      title: "Web Development Project",
      description: "Build a responsive landing page",
      status: "In Progress",
      dueDate: "2025-12-15",
      progress: 65,
      reviews: { pending: 2, completed: 3 },
      members: 4,
    },
    {
      id: 2,
      title: "Research Paper Analysis",
      description: "Peer review academic papers",
      status: "Review Pending",
      dueDate: "2025-12-10",
      progress: 85,
      reviews: { pending: 1, completed: 4 },
      members: 3,
    },
    {
      id: 3,
      title: "Mobile App Design",
      description: "Create UI/UX mockups",
      status: "Completed",
      dueDate: "2025-11-28",
      progress: 100,
      reviews: { pending: 0, completed: 5 },
      members: 5,
    },
  ];

  const recentFeedback = [
    {
      id: 1,
      from: "Sarah Johnson",
      project: "Web Development Project",
      message: "Great work on the responsive design! Consider adding...",
      time: "2 hours ago",
      type: "received",
    },
    {
      id: 2,
      from: "You",
      project: "Research Paper Analysis",
      message: "The analysis is thorough. I suggest improving...",
      time: "5 hours ago",
      type: "given",
    },
  ];

  const stats = [
    { label: "Active Projects", value: "3", icon: FileText, color: "text-primary" },
    { label: "Pending Reviews", value: "5", icon: Clock, color: "text-accent" },
    { label: "Reviews Given", value: "12", icon: MessageSquare, color: "text-secondary" },
    { label: "Completion Rate", value: "94%", icon: TrendingUp, color: "text-success" },
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome back,{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">Student!</span>
          </h1>
          <p className="text-muted-foreground">Here's an overview of your projects and reviews</p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-hover transition-shadow bg-card border-border">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects Section */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Projects</h2>
              <Button variant="outline" size="sm">View All</Button>
            </div>

            {projects.map((project) => (
              <Card key={project.id} className="hover:shadow-hover transition-shadow bg-card border-border">
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-1">{project.title}</CardTitle>
                      <CardDescription>{project.description}</CardDescription>
                    </div>
                    <Badge
                      variant={
                        project.status === "Completed"
                          ? "default"
                          : project.status === "Review Pending"
                          ? "secondary"
                          : "outline"
                      }
                      className={
                        project.status === "Completed"
                          ? "bg-success text-white"
                          : project.status === "Review Pending"
                          ? "bg-accent text-white"
                          : ""
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>
                </CardHeader>

                <CardContent>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {new Date(project.dueDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{project.members} members</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MessageSquare className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">
                        {project.reviews.completed} reviews
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild className="flex-1 bg-gradient-primary hover:opacity-90">
                      <Link to={`/project/${project.id}`}>View Project</Link>
                    </Button>
                    {project.reviews.pending > 0 && (
                      <Button asChild variant="outline" className="flex-1">
                        <Link to={`/review/${project.id}`}>
                          Review ({project.reviews.pending})
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-lg">Recent Feedback</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentFeedback.map((feedback) => (
                  <div key={feedback.id} className="border-l-2 border-primary pl-4 py-2">
                    <div className="flex items-start justify-between mb-1">
                      <span className="font-medium text-sm">{feedback.from}</span>
                      <Badge variant="outline" className="text-xs">
                        {feedback.type}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{feedback.project}</p>
                    <p className="text-sm mb-2">{feedback.message}</p>
                    <span className="text-xs text-muted-foreground">{feedback.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-primary text-white border-0">
              <CardContent className="p-6 space-y-4">
                <CheckCircle2 className="w-12 h-12" />
                <h3 className="text-xl font-bold">Need Help?</h3>
                <p className="text-sm opacity-90">
                  Check out our guides on providing effective peer feedback and collaborating successfully.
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

export default Dashboard;
