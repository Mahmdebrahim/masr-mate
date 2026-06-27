import HeroSection from "./components/HeroSection";
import StorySection from "./components/StorySection";
import StatsSection from "./components/StatsSection";
import TeamSection from "./components/TeamSection";
import ValuesSection from "./components/ValuesSection";
import LegacySection from "./components/LegacySection"; 
import CTASection from "./components/CTASection";

export default function AboutPage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <StatsSection />
      <TeamSection />
      <ValuesSection />
      <LegacySection />
      <CTASection />
    </>
  );
}