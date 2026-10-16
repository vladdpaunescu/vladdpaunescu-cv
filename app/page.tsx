import { Hero } from "@/components/hero";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Education } from "@/components/education";
import { Languages } from "@/components/languages";
import { Footer } from "@/components/footer";
import { SiteNav } from "@/components/site-nav";

export default function Home() {
  return (
    <main className="min-h-screen">
      <SiteNav />
      <Hero />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <Languages />
      <Footer />
    </main>
  );
}
