import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import {
  AboutSection,
  AppsSection,
  ContactSection,
  ExperienceSection,
  Footer,
  OpenSourceSection,
  SkillsSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <AppsSection />
        <OpenSourceSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
