"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Section } from "@/components/section";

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

function TimelineDot({ current }: { current: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="absolute -left-[4px] top-1.5 size-[9px] rounded-full border-2 border-primary"
      initial={{ backgroundColor: "#12202b", boxShadow: "0 0 0 0 rgba(240,166,60,0)" }}
      whileInView={{
        backgroundColor: "#f0a63c",
        boxShadow: current
          ? "0 0 12px 2px rgba(240,166,60,0.6)"
          : "0 0 6px 0 rgba(240,166,60,0.35)",
      }}
      viewport={{ once: true, margin: "0px 0px -35% 0px" }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
    />
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 65%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <Section id="experience" title="Experience">
      <ol ref={listRef} className="relative">
        {/* One continuous line behind every entry, filled as the reader scrolls. */}
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-0 left-0 md:left-[12rem] w-px bg-border"
        />
        <motion.span
          aria-hidden="true"
          className="absolute top-2 bottom-0 left-0 md:left-[12rem] w-px bg-primary origin-top"
          style={{ scaleY: reduceMotion ? 1 : fill }}
        />

        {experiences.map((exp, index) => {
          const current = exp.period.endsWith("Present");
          return (
            <li
              key={exp.period}
              className="md:grid md:grid-cols-[10rem_1fr] md:gap-x-8"
            >
              <p className="hidden md:block pt-0.5 text-sm text-muted-foreground tabular-nums">
                {exp.period}
                <br />
                {exp.experience}
              </p>

              <div
                className={`relative pl-6 md:pl-8 ${
                  index === experiences.length - 1 ? "pb-0" : "pb-10 md:pb-14"
                }`}
              >
                <TimelineDot current={current} />
                <p className="md:hidden mb-1 text-sm text-muted-foreground tabular-nums">
                  {exp.period}, {exp.experience.toLowerCase()}
                </p>
                <h3 className="text-lg md:text-xl font-semibold leading-snug text-foreground">
                  {exp.title}
                </h3>
                <p className="mt-0.5 font-medium text-muted-foreground">
                  {exp.company}
                </p>

                <ul className="mt-4 space-y-2 pl-4 list-disc marker:text-border text-sm md:text-[0.95rem] leading-relaxed text-muted-foreground max-w-prose">
                  {exp.description.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <p className="mt-4 text-sm text-signal">
                  {exp.skills.join(" / ")}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
