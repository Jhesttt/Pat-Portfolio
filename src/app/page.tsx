import { ContactSection } from "@/components/home/contact-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { HobbiesSection } from "@/components/home/hobbies-section";
import { JourneySection } from "@/components/home/journey-section";
import { SkillsSection } from "@/components/home/skills-section";

export default function HomePage() {
  return (
    <main id="main" className="flex-1 overflow-x-clip">
      <Hero />
      <FeaturedProjects />
      <SkillsSection />
      <JourneySection />
      <HobbiesSection />
      <ContactSection />
    </main>
  );
}
