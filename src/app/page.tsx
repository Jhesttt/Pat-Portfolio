import { ContactSection } from "@/components/home/contact-section";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { Hero } from "@/components/home/hero";
import { SkillsSection } from "@/components/home/skills-section";

export default function HomePage() {
  return (
    <main id="main" className="flex-1 overflow-x-clip">
      <Hero />
      <FeaturedProjects />
      <SkillsSection />
      <ContactSection />
    </main>
  );
}
