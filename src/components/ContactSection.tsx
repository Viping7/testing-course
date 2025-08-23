import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MessageCircle, Phone, Mail, Clock, MapPin } from "lucide-react";

const ContactSection = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+917842245731", "_blank");
  };

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Phone",
      details: "+91 XXXXX XXXXX",
      action: "Call Now"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Response Time",
      details: "Within 2 hours",
      action: "Available 9 AM - 9 PM"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Training Mode",
      details: "Online Live Sessions",
      action: "Join from Anywhere"
    }
  ];

  const quickQuestions = [
    "What is the course duration and schedule?",
    "Do I need any prior experience?", 
    "What tools will I learn?",
    "How do you help with job placement?",
    "What is the fee structure?",
    "Can I get a demo session?"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Start Your Testing Career?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Get in touch with us today to begin your journey towards a successful career in software testing
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form / WhatsApp CTA */}
          <div className="space-y-8">
            <Card className="border-0 bg-gradient-to-br from-card to-secondary/20 shadow-lg">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    Start Your Conversation
                  </h3>
                  <p className="text-muted-foreground">
                    Message us on WhatsApp for instant responses to all your questions about the course, 
                    pricing, and career guidance.
                  </p>
                </div>

                <Button 
                  variant="whatsapp" 
                  size="xl" 
                  className="w-full"
                  onClick={handleWhatsAppClick}
                >
                  <MessageCircle className="w-6 h-6" />
                  Message Us on WhatsApp
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  Click to open WhatsApp and start chatting instantly
                </div>
              </CardContent>
            </Card>

            {/* Quick Questions */}
            <Card className="border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6 space-y-4">
                <h4 className="text-lg font-semibold text-foreground">
                  Common Questions We Answer
                </h4>
                <div className="grid gap-2">
                  {quickQuestions.map((question, index) => (
                    <div 
                      key={index}
                      className="p-3 bg-secondary/30 rounded-lg text-sm text-muted-foreground hover:bg-secondary/50 transition-colors cursor-pointer"
                      onClick={handleWhatsAppClick}
                    >
                      • {question}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Click any question to ask us directly on WhatsApp
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="grid gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 bg-card/50 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{info.title}</h4>
                        <p className="text-muted-foreground">{info.details}</p>
                        <p className="text-sm text-accent">{info.action}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Additional CTAs */}
            <div className="space-y-4">
              <Card className="border-0 bg-gradient-to-r from-primary/10 to-accent/10">
                <CardContent className="p-6 text-center space-y-4">
                  <h4 className="text-lg font-semibold text-foreground">
                    Free Career Consultation
                  </h4>
                  <p className="text-muted-foreground">
                    Get personalized advice on your testing career path
                  </p>
                  <Button 
                    variant="cta" 
                    onClick={handleWhatsAppClick}
                  >
                    Book Free Consultation
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-r from-accent/10 to-primary/10">
                <CardContent className="p-6 text-center space-y-4">
                  <h4 className="text-lg font-semibold text-foreground">
                    Demo Session Available
                  </h4>
                  <p className="text-muted-foreground">
                    Experience our teaching style before enrolling
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 text-center">
          <Card className="max-w-2xl mx-auto border-0 bg-gradient-to-r from-primary to-accent text-white">
            <CardContent className="p-8 space-y-4">
              <h3 className="text-2xl font-bold">Your Testing Career Starts Here</h3>
              <p className="text-blue-100">
                Join hundreds of successful students who've transformed their careers with our comprehensive testing program.
              </p>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white/30 text-primary hover:bg-white hover:text-primary"
                onClick={handleWhatsAppClick}
              >
                <MessageCircle className="w-5 h-5" />
                Get Started Today
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;