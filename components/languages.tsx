"use client";

import { motion } from "framer-motion";

const languages = [
  { name: "Romanian", level: "Native" },
  { name: "English", level: "Advanced" },
  { name: "French", level: "Beginner" },
  { name: "German", level: "Beginner" },
];

export function Languages() {
  return (
    <section id="languages" className="px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-sm uppercase tracking-widest text-muted-foreground mb-12"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          Languages
        </motion.h2>

        <motion.div
          className="p-6 rounded-lg bg-card/30 border border-border/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {languages.map((lang, index) => (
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
