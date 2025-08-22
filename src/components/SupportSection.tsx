import { Card, CardContent } from "@/components/ui/card";
import { FileText, Users, Target, CheckCircle } from "lucide-react";

const SupportSection = () => {
  const supportServices = [
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Resume Preparation",
      description: "Get your resume tailored specifically for QA and Testing roles",
      features: [
        "Industry-specific keywords optimization",
        "ATS-friendly formatting",
        "Project showcase guidance",
        "Skills highlighting strategies"
      ]
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Mock Interviews",
      description: "Practice sessions to boost your confidence and interview skills",
      features: [
        "Real interview scenarios",
        "Technical question practice",
        "Behavioral interview training",
        "Immediate feedback and improvement tips"
      ]
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Placement Guidance",
      description: "Strategic tips and support to apply effectively for testing roles",
      features: [
        "Company research guidance",
        "Application strategy planning",
        "Portfolio development support",
        "Interview scheduling assistance"
      ]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Complete Career Support Package
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just teach you testing - we ensure you're fully prepared to land your dream job
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {supportServices.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-secondary/20">
              <CardContent className="p-8 space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Success Timeline */}
        <div className="bg-gradient-to-r from-secondary/20 to-primary/5 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Your Success Timeline
            </h3>
            <p className="text-muted-foreground">
              From training completion to landing your first job
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                1
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Week 1-2</h4>
                <p className="text-sm text-muted-foreground">Resume preparation and optimization for testing roles</p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                2
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Week 3-4</h4>
                <p className="text-sm text-muted-foreground">Mock interviews and skill assessment practice</p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
                3
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Week 5-6</h4>
                <p className="text-sm text-muted-foreground">Job application strategy and company targeting</p>
              </div>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-accent rounded-full flex items-center justify-center text-white font-bold text-lg">
                4
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Week 7+</h4>
                <p className="text-sm text-muted-foreground">Ongoing support until job placement success</p>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantee Section */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-br from-accent/5 to-primary/5">
            <CardContent className="p-8 space-y-4">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Our Commitment to You</h3>
              <p className="text-muted-foreground leading-relaxed">
                We provide continuous support until you successfully land your first testing role. 
                Your success is our priority, and we're with you every step of the way.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;