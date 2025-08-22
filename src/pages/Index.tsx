import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import TrainerSection from "@/components/TrainerSection";
import CareerSection from "@/components/CareerSection";
import SupportSection from "@/components/SupportSection";
import CourseDetailsSection from "@/components/CourseDetailsSection";
import PricingSection from "@/components/PricingSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <BenefitsSection />
      <TrainerSection />
      <CareerSection />
      <CourseDetailsSection />
      <PricingSection />
      <ContactSection />
    </div>
  );
};

export default Index;
