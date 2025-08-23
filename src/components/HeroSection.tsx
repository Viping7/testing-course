import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-testing.jpg";

const HeroSection = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/+917842245731", "_blank");
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-primary/90 to-accent flex items-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Kickstart Your{" "}
                <span className="bg-gradient-to-r from-accent to-white bg-clip-text text-transparent">
                  IT Career
                </span>{" "}
                with Manual + API Testing
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 max-w-2xl">
                Learn essential testing skills in 6 weeks with hands-on guidance. 
                No coding background required to start your journey.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="hero" 
                size="xl"
                onClick={handleWhatsAppClick}
                className="group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Join Now
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">6</div>
                <div className="text-sm text-blue-100">Weeks Duration</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">100%</div>
                <div className="text-sm text-blue-100">Hands-on Training</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">∞</div>
                <div className="text-sm text-blue-100">Career Support</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={heroImage} 
                alt="IT Testing Career Training" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-accent text-white p-4 rounded-lg shadow-lg">
              <div className="text-sm font-semibold">Live Sessions</div>
              <div className="text-xs opacity-90">Interactive Learning</div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white text-primary p-4 rounded-lg shadow-lg">
              <div className="text-sm font-semibold">Job Ready</div>
              <div className="text-xs opacity-90">in 6 Weeks</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;