import { SkipLink } from "@/components/SkipLink";
import { Navigation, Header } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { HeroSectionB } from "@/components/HeroSectionB";
import { useVariant } from "@/hooks/useVariant";
import { FeaturesSection } from "@/components/FeaturesSection";
import { WhySection } from "@/components/WhySection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { BetaTestingSection } from "@/components/BetaTestingSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  const variant = useVariant();

  return (
    <div className="min-h-screen bg-background">
      <SkipLink />
      <Navigation />
      <Header />
      <main id="main-content" tabIndex={-1}>
        {variant === "b" ? <HeroSectionB /> : <HeroSection />}
        <FeaturesSection />
        <WhySection />
        <TestimonialsSection />
        <BetaTestingSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
