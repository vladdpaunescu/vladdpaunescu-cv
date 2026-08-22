"use client";

import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface ExperienceItem {
  period: string;
  experience: string;
  title: string;
  company: string;
  description: string[];
  skills: string[];
}

const experiences: ExperienceItem[] = [
  {
    period: "July 2026 — Present",
    experience: "2 Months",
    title: "Project Manager - HeRo - HR Platform",
    company: "BEST Brasov",
    description: [
      "Leading a team of 6 in the development and deployment of an internal HR platform for BEST Brasov, overseeing all phases from concept to deployment.",
      "Managing project timelines, resources, and deliverables to ensure successful project completion.",
      "Facilitating communication between team members and stakeholders to align project goals and expectations.",
      "Implementing agile methodologies to enhance team productivity and project efficiency.",
      "Conducting regular code reviews and providing feedback to ensure code quality and adherence to best practices.",
    ],
    skills: ["Project Management", "Team Leadership", "Agile Methodologies", "HR Platform Development"],
  },
  {
    period: "July 2024 — July 2026",
    experience: "2 Years",
    title: "Junior Software Engineer",
    company: "e-novation GmbH",
    description: [
      "Contributed to the development and integration of software components across 7 automotive projects for OEM and Tier 1 customers",
      "Developed and validated MATLAB/Simulink models, including BTC-based testing, ensuring system correctness and requirement compliance",
      "Built and maintained GitLab CI/CD pipelines across multiple projects, enabling automated ECU software testing",
      "Developed Bash scripts for CI/CD automation and Python/C++/Java tools for internal use, including architecture modeling and reverse transformation utilities",
      "Designed tools for log analysis and debugging, and performed system-level debugging to identify root causes of integration issues",
      "Used Docker for environment virtualization and reproducibility in embedded software projects",
      "Applied ISO 26262 and AUTOSAR standards to ensure compliance with safety and architectural requirements",
    ],
    skills: [
      "MATLAB/Simulink",
      "GitLab CI/CD",
      "Python",
      "C++",
      "Docker",
      "ISO 26262",
      "AUTOSAR",
    ],
  },
  {
    period: "March 2024 — July 2024",
    experience: "5 Months",
    title: "Software Developer Apprenticeship",
    company: "e-novation GmbH",
    description: [
      "Contributed to full-stack development within real-world software projects",
      "Designed and developed an application integrating with IBM DOORS via REST API",
      "Automated data extraction and processing to support project-specific workflows",
      "Implemented functionality for generating reports and statistics based on project data",
      "Improved efficiency of data analysis and reporting through automation",
      "Collaborated with team members to deliver functional solutions aligned with project requirements",
    ],
    skills: ["REST API", "IBM DOORS", "Full-stack Development", "Automation"],
  },
  {
    period: "September 2023 — January 2024",
    experience: "5 Months",
    title: "Web Development Apprenticeship",
    company: "Digital Nation",
    description: [
      "Generația Tech alumni, the national program for IT & digital skills development run by Digital Nation in partnership with top companies in Romania",
      "Completed the Web Development track, learning to build landing pages for simple to medium-complexity requests",
      "Built site functionality using WordPress plugins and integrated custom HTML templates into WordPress websites",
      "Active member of the Digital Nation community, developing teamwork, effective communication, autonomy, proactivity, and solution-oriented thinking",
    ],
    skills: ["Web Development", "WordPress", "HTML", "Romanian"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export function Experience() {
  return (
    <section id="experience" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-sm uppercase tracking-widest text-muted-foreground mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Experience
        </motion.h2>

        <motion.div
          className="space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group grid md:grid-cols-[200px_1fr] gap-4 md:gap-8 p-6 rounded-lg hover:bg-card/50 transition-colors"
              whileHover={{ x: 4 }}
            >
              <div className="text-sm text-muted-foreground font-mono">
                {exp.period}
                <br />
                {exp.experience}
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {exp.title} ·{" "}
                    <span className="text-primary">{exp.company}</span>
                  </h3>
                </div>

                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <motion.li
                      key={i}
                      className="text-muted-foreground leading-relaxed text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      {item}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: skillIndex * 0.05 }}
                    >
                      <Badge
                        variant="secondary"
                        className="bg-primary/10 text-primary border-0 hover:bg-primary/20 transition-colors"
                      >
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
