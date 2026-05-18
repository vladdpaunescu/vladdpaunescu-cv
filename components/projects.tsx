"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";

const projects = [
  {
    name: "MIS Seminary",
    description:
      "Seminary repository for Management Information Systems subject - featuring data analysis and visualization using Jupyter Notebooks.",
    url: "https://github.com/vladdpaunescu/mis_seminary",
    language: "Jupyter Notebook",
    stars: 0,
    tags: ["Data Analysis", "Python", "Jupyter"],
  },
  {
    name: "Moeciu School",
    description:
      "An official website for Moeciu de Sus School. Built as a team project during college curriculum, featuring modern web technologies.",
    url: "https://github.com/vladdpaunescu/moeciu-school",
    language: "TypeScript",
    stars: 1,
    tags: ["TypeScript", "Web Development", "Team Project"],
  },
  {
    name: "Aspire Learning",
    description:
      "Green Tech Hackathon competition project - developed solutions for sustainable technology challenges with a focus on environmental impact.",
    url: "https://github.com/vladdpaunescu/aspire-learning",
    language: "Python",
    stars: 1,
    tags: ["Python", "Hackathon", "Green Tech"],
  },
  {
    name: "BEST Brasov Projects",
    description:
      "Web development projects for BEST Brasov organization - Hero and Frozen themed event websites.",
    url: "https://github.com/vladdpaunescu/hero-bestbrasov",
    language: "JavaScript",
    stars: 1,
    tags: ["JavaScript", "PHP", "Events"],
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
            A selection of personal and collaborative projects
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group block p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5 text-muted-foreground" />
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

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
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-3 h-3 rounded-full ${languageColors[project.language] || "bg-gray-500"}`}
                  />
                  <span>{project.language}</span>
                </div>
                {project.stars > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    <span>{project.stars}</span>
                  </div>
                )}
              </div>
            </motion.a>
          ))}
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
