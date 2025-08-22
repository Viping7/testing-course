import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Building, Users, Heart } from "lucide-react";

const TrainerSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Meet Your Expert Trainer
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Learn from an experienced professional with proven expertise in manual and API testing
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden bg-gradient-to-br from-card to-secondary/20 border-0 shadow-lg">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-5 gap-0">
                {/* Profile Image Area */}
                <div className="md:col-span-2 bg-gradient-to-br from-primary to-accent p-8 flex items-center justify-center">
                  <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center">
                    <div className="w-40 h-40 bg-white/30 rounded-full flex items-center justify-center">
                      <div className="text-6xl font-bold text-white">AK</div>
                    </div>
                  </div>
                </div>

                {/* Content Area */}
                <div className="md:col-span-3 p-8 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      Apoorva Kabadige
                    </h3>
                    <p className="text-lg text-muted-foreground">
                      Senior QA Engineer & Testing Mentor
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary">Manual Testing</Badge>
                    <Badge variant="secondary" className="bg-accent/10 text-accent">API Testing</Badge>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">Postman Expert</Badge>
                    <Badge variant="secondary" className="bg-accent/10 text-accent">REST & SOAP</Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Award className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">7+ Years Experience</h4>
                        <p className="text-sm text-muted-foreground">Extensive experience in Manual Testing & API Testing with industry-leading tools</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Building className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">Top IT Companies</h4>
                        <p className="text-sm text-muted-foreground">Worked with leading technology companies on complex testing projects</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Heart className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">Passionate Mentor</h4>
                        <p className="text-sm text-muted-foreground">Dedicated to helping aspirants achieve their career goals with personalized guidance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Expertise Highlights */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center p-6 bg-primary/5 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-2">7+</div>
              <div className="text-sm text-muted-foreground">Years of Testing Experience</div>
            </div>
            <div className="text-center p-6 bg-accent/5 rounded-xl">
              <div className="text-3xl font-bold text-accent mb-2">3</div>
              <div className="text-sm text-muted-foreground">Multinational Companies</div>
            </div>
            <div className="text-center p-6 bg-primary/5 rounded-xl">
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <div className="text-sm text-muted-foreground">Enterprise Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainerSection;