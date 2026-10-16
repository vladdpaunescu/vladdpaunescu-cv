import { Github } from "lucide-react";
import { Section } from "@/components/section";

interface Project {
  name: string;
  description: string;
  url?: string;
  organization?: string;
  period?: string;
  status?: "Active";
  role?: string;
  team?: string;
  phase?: string;
  tags: string[];
}

const projects: Project[] = [
  {
    name: "HeRo - HR Platform",
    description:
      "Internal platform for BEST Brasov to monitor and manage human resources across the organization. Leading a team of 6 as Project Manager through the Concept, Development & Testing, and Deployment phases.",
    url: "https://github.com/bestbrasov/hero-bestbrasov",
    organization: "BEST Brasov",
    status: "Active",
    role: "Project Manager",
    tags: ["Project Management", "HR Platform", "Team Leadership"],
  },
  {
    name: "Evergreen Brides Website",
    description:
      "Marketing website for Evergreen Brides, a bridal wear business, showcasing dresses, services, and contact information.",
    url: "https://github.com/evergreenbrides/evergreen-website",
    role: "Freelance Web Developer",
    period: "Jan 2026 - Feb 2026",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Moeciu School — Website & Intranet Platform",
    description:
      "Official website for Moeciu de Jos School, extended with a private intranet platform for admins, teachers, and students. Built as a team project across two college courses, it now includes role-based management of grades, attendance, and class assignments on top of the public site.",
    url: "https://github.com/vladdpaunescu/moeciu-school",
    role: "Software Developer",
    organization: "Universitatea Transilvania din Brașov",
    period: "Feb 2026 - May 2026",
    tags: ["Next.js", "TypeScript", "Supabase", "Full-Stack"],
  },
  {
    name: "TARS Robot",
    description:
      "As part of the Robotics course, developed a robot inspired by the character TARS from the movie Interstellar. This project required integrating knowledge in mechanics, electronics, and computer science.",
    url: "https://github.com/vladdpaunescu/tars-robot",
    organization: "Universitatea Transilvania din Brașov",
    role: "Software Developer, 3D Design Engineer",
    period: "Nov 2024 - Jan 2025",
    tags: ["Robotics", "Mechanics", "Electronics", "Project Management", "3D Design"],
  },
  {
    name: "Data Processing: Asymmetric & Symmetric Keys in SQL",
    description:
      "Academic research exploring cryptographic security in SQL databases, focused on symmetric and asymmetric encryption - analyzing their principles, algorithms, performance, and practical implementations, including real-world SQL key management and post-quantum cryptography.",
    organization: "Universitatea Transilvania din Brașov",
    role: "Researcher",
    period: "Mar 2024 - May 2024",
    tags: ["Cybersecurity", "SQL", "Cryptography"],
  },
];

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <p className="text-muted-foreground mb-6">
        A selection of personal and academic projects.
      </p>

      <ul className="border-t border-border">
        {projects.map((project) => (
          <li key={project.name} className="group relative py-6 md:py-8 border-b border-border">
            <span
              aria-hidden="true"
              className="absolute -left-4 md:-left-6 top-6 md:top-8 bottom-6 md:bottom-8 w-[2px] rounded-full bg-primary origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300 motion-reduce:transition-none"
            />
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-stretch-semi-expanded text-lg md:text-xl font-bold leading-snug text-foreground group-hover:text-primary transition-colors">
                {project.name}
              </h3>
              {project.status === "Active" && (
                <span className="inline-flex items-center gap-2 text-sm text-primary">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-primary animate-lamp"
                  />
                  Active
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              {project.role && <span className="text-foreground/80">{project.role}</span>}
              {project.organization && <span>{project.organization}</span>}
              {project.period && <span className="tabular-nums">{project.period}</span>}
            </div>

            <p className="mt-3 max-w-prose leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm">
              <p className="text-signal">{project.tags.join(" / ")}</p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-primary transition-colors"
                >
                  <Github className="w-4 h-4 transition-transform group-hover/link:-rotate-12 motion-reduce:transition-none" aria-hidden="true" />
                  Source code
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <a
        href="https://github.com/vladdpaunescu"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block mt-6 text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-primary transition-colors"
      >
        All projects on GitHub
      </a>
    </Section>
  );
}
