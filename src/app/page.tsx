import { SceneBackdrop } from "@/components/three/SceneBackdrop";
import { InteractiveAura } from "@/components/layout/InteractiveAura";
import { GrokPreloader } from "@/components/grok-bot/GrokPreloader";
import { FloatingGrokCompanion } from "@/components/grok-bot/FloatingGrokCompanion";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressRail } from "@/components/layout/ScrollProgressRail";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutCraftSection } from "@/components/sections/AboutCraftSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <GrokPreloader />
      <SceneBackdrop />
      <InteractiveAura />
      <Navbar />
      <ScrollProgressRail />
      <FloatingGrokCompanion />
      <main className="relative z-10">
        <HeroSection />
        <AboutCraftSection />
        <ProjectsSection />
        <SkillsSection />
        <JourneySection />
        <CertificatesSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
