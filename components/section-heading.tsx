"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SectionHeading({ children }: { children: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <h2 className="font-stretch-expanded text-2xl md:text-3xl font-extrabold tracking-tight text-foreground lg:sticky lg:top-24 lg:self-start overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </h2>
  );
}
