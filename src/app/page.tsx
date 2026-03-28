import HeroSection from "../components/HeroSection";
import ProblemSection from "../components/ProblemSection";
import ServicesSection from "../components/ServicesSection";
import TestimonialsSection from "../components/TestimonialsSection";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <>
      <div className="noise-overlay" />
      <HeroSection />
      <ProblemSection />
      <ServicesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
