import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, User, Star, MessageCircle } from "lucide-react";

const PricingSection = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+917842245731", "_blank");
  };

  const batchFeatures = [
    "6 weeks comprehensive training",
    "Live online group sessions",
    "Manual + API testing curriculum",
    "Course completion certificate",
    "Resume preparation support",
    "Basic interview guidance",
    "Group project collaboration",
    "Community support access",
    "Bonus SQL Basics"
  ];

  const personalFeatures = [
    "6 weeks intensive 1-on-1 training",
    "Customized learning pace",
    "Personalized curriculum focus",
    "Individual project mentoring",
    "Advanced resume optimization",
    "Dedicated mock interview sessions",
    "Priority job placement support",
    "Unlimited doubt clearing sessions",
    "Direct trainer WhatsApp access",
    "Flexible scheduling",
    "Bonus SQL Basics"
  ];  

  return (
    <section className="py-20 bg-gradient-to-br from-secondary/30 to-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Select the training option that best fits your learning style and career goals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Batch Training */}
          <Card className="relative group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-card to-secondary/20">
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Batch Training</h3>
                  <p className="text-muted-foreground">Group Learning Experience</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-primary">₹6000</span>
                  <span className="text-muted-foreground">per person</span>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Popular Choice
                  </Badge>
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    Great Value
                  </Badge>
                </div>
              </div>

              <ul className="space-y-3">
                {batchFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4 text-accent" />
                  <span>Batch size: 8-12 students</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-accent" />
                  <span>Peer learning and networking</span>
                </div>
              </div>

              <Button 
                variant="cta" 
                size="lg" 
                className="w-full"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="w-4 h-4" />
                Enroll in Batch Training
              </Button>
            </CardContent>
          </Card>

          {/* Personal Training */}
          <Card className="relative group hover:shadow-xl transition-all duration-300 border-2 border-accent/20 bg-gradient-to-br from-card to-accent/5">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-gradient-to-r from-accent to-primary text-white px-4 py-1">
                Most Effective
              </Badge>
            </div>
            
            <CardContent className="p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-accent/20 to-primary/20 rounded-lg flex items-center justify-center">
                  <User className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Personal Training</h3>
                  <p className="text-muted-foreground">1-on-1 Mentoring</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-accent">₹12,000</span>
                  <span className="text-muted-foreground">per person</span>
                </div>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-accent/10 text-accent">
                    Premium Quality
                  </Badge>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Fastest Results
                  </Badge>
                </div>
              </div>

              <ul className="space-y-3">
                {personalFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="w-4 h-4 text-accent" />
                  <span>100% personalized attention</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-accent" />
                  <span>Customized to your career goals</span>
                </div>
              </div>

              <Button 
                variant="hero" 
                size="lg" 
                className="w-full"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="w-4 h-4" />
                Get Personal Training
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Benefits */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl font-bold text-center text-foreground mb-8">
              Why Choose Our Training?
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground">Batch Training Benefits</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">Cost-effective learning solution</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">Peer interaction and collaboration</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">Shared learning experiences</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-foreground">Personal Training Benefits</h4>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-muted-foreground">Accelerated learning progress</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-muted-foreground">Tailored curriculum and pace</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-muted-foreground">Premium placement support</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact for Pricing */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Ready to start your testing career journey? Contact us for detailed pricing and enrollment.
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
          >
            <MessageCircle className="w-5 h-5" />
            Get Pricing Details on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;