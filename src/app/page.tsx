import GraphBackground    from "@/components/GraphBackground";
import NodeHighlight     from "@/components/NodeHighlight";
import Nav                from "@/components/Nav";
import Hero               from "@/components/Hero";
import FocusPanel         from "@/components/FocusPanel";
import Work               from "@/components/Work";
import ResearchLab        from "@/components/ResearchLab";
import JourneySection     from "@/components/JourneySection";
import Garden             from "@/components/Garden";
import PhilosophySection  from "@/components/PhilosophySection";
import ExperienceSection  from "@/components/ExperienceSection";
import ContactSection     from "@/components/ContactSection";
import FooterSection      from "@/components/FooterSection";

export default function Page() {
  return (
    <>
      {/* Fixed background */}
      <GraphBackground />
      {/* Cursor interaction */}
      <NodeHighlight />

      {/* All page content — z-10 so it renders above the background */}
      <main className="relative" style={{ zIndex: 10 }}>
        <Nav />
        <Hero />
        <FocusPanel />
        <Work />
        <ResearchLab />
        <JourneySection />
        <Garden />
        <PhilosophySection />
        <ExperienceSection />
        <ContactSection />
        <FooterSection />
      </main>
    </>
  );
}
