"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  return (
    <section id="education" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-sm uppercase tracking-widest text-muted-foreground mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Education
        </motion.h2>

        <motion.div
          className="p-6 rounded-lg bg-card/30 border border-border/50 hover:border-primary/30 transition-colors group"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          whileHover={{ y: -4 }}
        >
          <div className="flex items-start gap-4">
            <motion.div
              className="p-3 rounded-lg bg-primary/10 text-primary"
              whileHover={{ rotate: 10, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <GraduationCap className="w-6 h-6" />
            </motion.div>

            <div className="space-y-2">
              <motion.div
                className="text-sm text-muted-foreground font-mono"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                Oct 2023 — Present
              </motion.div>
              <motion.h3
                className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.3 }}
              >
                Bachelor of Science in Automatics & Applied Computer Science
              </motion.h3>
              <motion.p
                className="text-muted-foreground"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.4 }}
              >
                Faculty of Electrical Engineering & Computer Science
              </motion.p>
              <motion.p
                className="text-primary font-medium"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.5 }}
              >
                {'"Transilvania" University, Brasov'}
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
