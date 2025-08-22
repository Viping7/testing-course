import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Briefcase, DollarSign, TrendingUp, Target } from "lucide-react";

const CareerSection = () => {
  const careerPaths = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "QA Tester",
      description: "Entry-level position focusing on manual testing and bug identification",
      salary: "₹3-5 LPA"
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "Senior Test Engineer",
      description: "Technical testing role with API testing and automation opportunities",
      salary: "₹6-8 LPA"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "API Test Engineer",
      description: "Specialized role in API testing, automation, and performance testing",
      salary: "₹6-10 LPA"
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Senior QA Lead",
      description: "Leadership role managing testing teams and quality processes",
      salary: "₹10-15 LPA"
    }
  ];

  const advantages = [
    {
      title: "Easy Entry Point",
      description: "Best way to enter IT without heavy coding requirements",
      highlight: "No Programming Background Needed"
    },
    {
      title: "Career Switching",
      description: "Perfect opportunity to switch from non-IT to IT with testing skills",
      highlight: "Smooth Transition Path"
    },
    {
      title: "Industry Demand",
      description: "Strong demand for QA testers across all industries and company sizes",
      highlight: "High Job Security"
    },
    {
      title: "Growth Potential",
      description: "Multiple advancement opportunities in automation, leadership, and specialization",
      highlight: "Clear Career Progression"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/20 to-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Career Advantage in Testing
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how Manual + API Testing creates unlimited opportunities for career growth and success
          </p>
        </div>

        {/* Career Advantages Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/70 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <ArrowRight className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">{advantage.title}</h3>
                    <p className="text-muted-foreground">{advantage.description}</p>
                    <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm rounded-full font-medium">
                      {advantage.highlight}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Career Path Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-foreground mb-12">
            Your Career Progression Path
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            {careerPaths.map((path, index) => (
              <Card key={index} className="relative group hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-card to-secondary/30">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                    {path.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground mb-2">{path.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{path.description}</p>
                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-semibold">
                      {path.salary}
                    </div>
                  </div>
                  {index < careerPaths.length - 1 && (
                    <div className="hidden absolute top-1/2 -right-3 w-6 h-6 bg-accent rounded-full md:flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Success Statistics */}
        {/* <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold mb-4">Success Statistics</h3>
            <p className="text-blue-100">Real numbers from our training program graduates</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">95%</div>
              <div className="text-sm text-blue-100">Job Placement Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">6-8</div>
              <div className="text-sm text-blue-100">Weeks to First Job</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">₹5.2L</div>
              <div className="text-sm text-blue-100">Average Starting Salary</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">100+</div>
              <div className="text-sm text-blue-100">Companies Hiring</div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default CareerSection;