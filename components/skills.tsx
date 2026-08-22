"use client";

import { Badge } from "@/components/ui/badge";
import {
  Code2,
  GitBranch,
  Container,
  Globe,
  Settings,
  Shield,
  Wrench,
} from "lucide-react";
import { motion } from "framer-motion";

interface SkillCategory {
  icon: React.ReactNode;
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: <Settings className="w-5 h-5" />,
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
    icon: <Code2 className="w-5 h-5" />,
    title: "Scripting & Automation",
    skills: ["Bash", "Python", "C/C++", "Java", "Tooling Development"],
  },
  {
    icon: <Globe className="w-5 h-5" />,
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
    icon: <GitBranch className="w-5 h-5" />,
    title: "CI/CD & Build Systems",
    skills: [
      "GitLab CI/CD",
      "Pipeline Development",
      "Build Systems Integration",
      "Automated Testing",
    ],
  },
  {
    icon: <Container className="w-5 h-5" />,
    title: "Containerization & Tools",
    skills: ["Docker", "Environment Setup", "Workflow Optimization"],
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Automotive Standards",
    skills: [
      "ISO 26262",
      "AUTOSAR",
      "Functional Safety",
      "Software Architecture",
    ],
  },
  {
    icon: <Wrench className="w-5 h-5" />,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export function Skills() {
  return (
    <section id="skills" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-sm uppercase tracking-widest text-muted-foreground mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Skills & Competencies
        </motion.h2>

        <motion.div
          className="flex flex-wrap justify-center gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] p-6 rounded-lg bg-card/30 border border-border/50 hover:border-primary/30 transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="text-primary"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.2, delay: skillIndex * 0.05 }}
                  >
                    <Badge
                      variant="outline"
                      className="border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Languages */}
        <motion.div
          className="mt-12 p-6 rounded-lg bg-card/30 border border-border/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="font-semibold text-foreground mb-4">Languages</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Romanian", level: "Native" },
              { name: "English", level: "Advanced" },
              { name: "French", level: "Beginner" },
              { name: "German", level: "Beginner" },
            ].map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <p className="text-foreground font-medium">{lang.name}</p>
                <p className="text-sm text-muted-foreground">{lang.level}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
