import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle2, Users, MessageSquare, BarChart3, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-collaboration.jpg";
import reviewIcon from "@/assets/review-icon.jpg";
import collaborateIcon from "@/assets/collaborate-icon.jpg";
import monitorIcon from "@/assets/monitor-icon.jpg";

const Index = () => {
  const features = [
    {
      icon: reviewIcon,
      title: "Peer Review",
      description: "Review and evaluate your peers' work with structured feedback tools",
    },
    {
      icon: collaborateIcon,
      title: "Collaboration",
      description: "Work together on projects in real-time with your team members",
    },
    {
      icon: monitorIcon,
      title: "Progress Tracking",
      description: "Teachers can monitor student progress and collaboration quality",
    },
  ];

  const benefits = [
    "Structured peer feedback system",
    "Real-time collaboration tools",
    "Assignment management",
    "Progress analytics",
    "Constructive feedback guides",
    "Team workspace organization",
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Navbar />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Enhance Learning Through{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Peer Collaboration
              </span>
            </h1>
            <p className="text-lg text-muted-foreground">
              A comprehensive platform for students to collaborate on projects, review each other's work,
              and provide constructive feedback to enhance learning outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 shadow-hover">
                <Link to="/dashboard">
                  Start Collaborating <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/admin">Teacher Dashboard</Link>
              </Button>
            </div>
          </div>
          
          <div className="relative animate-scale-in">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
            <img
              src={heroImage}
              alt="Students collaborating"
              className="relative rounded-2xl shadow-hover w-full"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for Effective{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Peer Learning
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed to facilitate collaboration and peer evaluation
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-hover transition-all duration-300 hover:-translate-y-1 border-border bg-card"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-24 h-24 mx-auto rounded-2xl overflow-hidden group-hover:scale-110 transition-transform">
                  <img src={feature.icon} alt={feature.title} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-semibold text-center">{feature.title}</h3>
                <p className="text-muted-foreground text-center">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-card rounded-2xl shadow-card border border-border p-8 md:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Why Choose{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  PeerReview?
                </span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our platform provides comprehensive tools for both students and teachers to enhance the learning
                experience through effective peer collaboration and review.
              </p>
              <div className="grid gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <Card className="bg-gradient-primary text-white border-0">
                <CardContent className="p-6 text-center">
                  <Users className="w-12 h-12 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">500+</div>
                  <div className="text-sm opacity-90">Active Students</div>
                </CardContent>
              </Card>
              <Card className="bg-secondary text-white border-0">
                <CardContent className="p-6 text-center">
                  <MessageSquare className="w-12 h-12 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">1,200+</div>
                  <div className="text-sm opacity-90">Reviews Completed</div>
                </CardContent>
              </Card>
              <Card className="bg-accent text-white border-0">
                <CardContent className="p-6 text-center">
                  <BarChart3 className="w-12 h-12 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">95%</div>
                  <div className="text-sm opacity-90">Satisfaction Rate</div>
                </CardContent>
              </Card>
              <Card className="bg-success text-white border-0">
                <CardContent className="p-6 text-center">
                  <CheckCircle2 className="w-12 h-12 mx-auto mb-3" />
                  <div className="text-3xl font-bold mb-1">350+</div>
                  <div className="text-sm opacity-90">Projects Completed</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 mb-16">
        <Card className="bg-gradient-primary text-white border-0 shadow-hover">
          <CardContent className="p-8 md:p-12 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Get Started?</h2>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Join hundreds of students and teachers already using PeerReview to enhance their learning experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
              >
                <Link to="/dashboard">Start as Student</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link to="/admin">Start as Teacher</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;
