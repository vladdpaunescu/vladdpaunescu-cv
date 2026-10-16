"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/section";

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Model-Based Development",
    skills: [
      "MATLAB",
      "Simulink",
      "System Modeling",
      "BTC Testing",
      "Formal Specifications",
    ],
  },
  {
    title: "Scripting & Automation",
    skills: ["Bash", "Python", "C/C++", "C#", "Java", "Tooling Development"],
  },
  {
    title: "Web Development",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "REST API",
      "Supabase",
    ],
  },
  {
    title: "CI/CD & Build Systems",
    skills: [
      "GitLab CI/CD",
      "Pipeline Development",
      "Build Systems Integration",
      "Automated Testing",
    ],
  },
  {
    title: "Containerization & Tools",
    skills: ["Docker", "Environment Setup", "Workflow Optimization"],
  },
  {
    title: "Automotive Standards",
    skills: [
      "ISO 26262",
      "AUTOSAR",
      "Functional Safety",
      "Software Architecture",
    ],
  },
  {
    title: "Debugging & Analysis",
    skills: [
      "TRACE32",
      "CANoe",
      "CANalyzer",
      "Root Cause Analysis",
      "System Integration",
    ],
  },
];

export function Skills() {
  const reduceMotion = useReducedMotion();
  return (
    <Section id="skills" title="Skills">
      <dl className="border-t border-border">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            className="group relative grid sm:grid-cols-[14rem_1fr] gap-x-8 gap-y-1 py-4 md:py-5 border-b border-border"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.5, delay: index * 0.06 }
            }
          >
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 -bottom-px h-px bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 motion-reduce:transition-none"
            />
            <dt className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {category.title}
            </dt>
            <dd className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
              {category.skills.join(", ")}
            </dd>
          </motion.div>
        ))}
      </dl>
    </Section>
  );
}
