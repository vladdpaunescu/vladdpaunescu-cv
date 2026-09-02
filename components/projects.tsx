"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, GraduationCap } from "lucide-react";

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
    role: "Sofware Developer",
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

const languageColors: Record<string, string> = {
  "Jupyter Notebook": "bg-orange-500",
  TypeScript: "bg-blue-500",
  Python: "bg-yellow-500",
  JavaScript: "bg-yellow-400",
  PHP: "bg-indigo-500",
  CSS: "bg-pink-500",
};

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-foreground mb-2">Projects</h2>
          <p className="text-muted-foreground">
            A selection of personal and academic projects
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6">
          {projects.map((project, index) => {
            const CardIcon = project.url ? Github : GraduationCap;

            return (
              <motion.a
                key={project.name}
                href={project.url}
                target={project.url ? "_blank" : undefined}
                rel={project.url ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={project.url ? { y: -5 } : undefined}
                className={`group block p-6 rounded-lg bg-card border border-border transition-all w-full md:w-[calc(50%-0.75rem)] ${
                  project.url
                    ? "hover:border-primary/50 cursor-pointer"
                    : "cursor-default"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <CardIcon className="w-5 h-5 text-muted-foreground" />
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    {project.status === "Active" && (
                      <span className="flex items-center gap-1.5 px-2 py-0.5 text-xs rounded-full bg-green-500/10 text-green-500">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                        Active
                      </span>
                    )}
                  </div>
                  {project.url && (
                    <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {project.description}
                </p>

                {(project.role || project.team || project.phase) && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-xs text-muted-foreground">
                    {project.role && <span>Role: {project.role}</span>}
                    {project.team && <span>{project.team}</span>}
                    {project.phase && <span>Current phase: {project.phase}</span>}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  {project.tags[0] && languageColors[project.tags[0]] && (
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-3 h-3 rounded-full ${languageColors[project.tags[0]]}`}
                      />
                      <span>{project.tags[0]}</span>
                    </div>
                  )}
                  {project.organization && <span>{project.organization}</span>}
                  {project.period && <span>{project.period}</span>}
                </div>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href="https://github.com/vladdpaunescu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <span>View all projects on GitHub</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
