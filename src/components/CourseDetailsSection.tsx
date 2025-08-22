import { Card, CardContent } from "@/components/ui/card";
import { Clock, Calendar, Video, BookOpen, CheckCircle, Code } from "lucide-react";

const CourseDetailsSection = () => {
  const courseModules = [
    {
      week: "Week 1-2",
      title: "Manual Testing Fundamentals",
      topics: [
        "Introduction to Software Testing",
        "Testing Types and Methodologies",
        "Test Case Writing and Execution",
        "Bug Reporting and Tracking"
      ]
    },
    {
      week: "Week 3-4", 
      title: "Advanced Manual Testing",
      topics: [
        "Test Planning and Strategy",
        "Regression and Smoke Testing",
        "User Acceptance Testing",
        "Testing Documentation"
      ]
    },
    {
      week: "Week 5-6",
      title: "API Testing Mastery",
      topics: [
        "Introduction to APIs (REST & SOAP)",
        "Postman Tool Mastery",
        "API Test Case Creation",
        "Real Project Implementation"
      ]
    }
  ];

  const courseFeatures = [
    {
      icon: <Video className="w-6 h-6 text-primary" />,
      title: "Live Online Sessions",
      description: "Interactive sessions with real-time doubt clearing"
    },
    {
      icon: <BookOpen className="w-6 h-6 text-accent" />,
      title: "Hands-on Projects",
      description: "Work on real-world testing scenarios and projects"
    },
    {
      icon: <Code className="w-6 h-6 text-primary" />,
      title: "Tool Training",
      description: "Master industry-standard tools like Postman, JIRA"
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-accent" />,
      title: "Certification",
      description: "Course completion certificate for your portfolio"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-secondary/20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Course Details
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A carefully structured 6-week program designed to make you job-ready in testing
          </p>
        </div>

        {/* Course Overview */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <Card className="text-center border-0 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">6 Weeks Duration</h3>
              <p className="text-muted-foreground">Intensive training program designed for quick career transition</p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 bg-gradient-to-br from-accent/5 to-primary/5">
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Online Live Sessions</h3>
              <p className="text-muted-foreground">Interactive learning with real-time interaction and doubt clearing</p>
            </CardContent>
          </Card>

          <Card className="text-center border-0 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground">Practical Projects</h3>
              <p className="text-muted-foreground">Real-world testing projects to build your portfolio</p>
            </CardContent>
          </Card>
        </div>

        {/* Course Modules */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">
            Course Curriculum
          </h3>
          <div className="grid lg:grid-cols-3 gap-8">
            {courseModules.map((module, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/70 backdrop-blur-sm">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {index + 1}
                    </div>
                    <span className="text-sm font-medium text-accent">{module.week}</span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-foreground mb-4">
                    {module.title}
                  </h4>
                  
                  <ul className="space-y-2">
                    {module.topics.map((topic, topicIndex) => (
                      <li key={topicIndex} className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{topic}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Course Features */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">
            What Makes Our Course Special
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courseFeatures.map((feature, index) => (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-secondary/30">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 mx-auto bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-foreground">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Outcomes */}
        <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-center text-foreground mb-8">
            What You'll Achieve
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Technical Skills</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Master manual testing methodologies</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Proficiency in API testing with Postman</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Understanding of REST and SOAP protocols</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">Test case design and execution skills</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-foreground">Career Readiness</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground">Industry-ready portfolio projects</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground">Professional testing documentation skills</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground">Interview preparation and confidence</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span className="text-muted-foreground">Networking with industry professionals</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseDetailsSection;