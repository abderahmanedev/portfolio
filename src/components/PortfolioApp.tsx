import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { HighlightsGrid } from "@/components/HighlightsGrid";
import { JourneyTimeline } from "@/components/JourneyTimeline";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { StackMatrix } from "@/components/StackMatrix";

export function PortfolioApp() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HighlightsGrid />
        <ProjectsArchive />
        <StackMatrix />
        <JourneyTimeline />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
