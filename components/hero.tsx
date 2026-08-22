"use client";

import Image from "next/image";
import { Github, Gitlab, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-20">
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20">
        {/* Left Column - Name & Navigation */}
        <motion.div
          className="space-y-8"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} transition={{ duration: 0.5 }}>
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-2 ring-border mb-6">
              <Image
                src="/profile.jpg"
                alt="Vlad-Ioan Paunescu"
                width={200}
                height={200}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
              Vlad-Ioan Paunescu
            </h1>
            <p className="text-xl md:text-2xl text-primary mt-3 font-medium">
              Junior Software Engineer
            </p>
            <p className="text-muted-foreground mt-2 text-lg">
              Model-Based Development, Automotive Systems & Web Development
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            className="hidden lg:block"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ul className="space-y-3">
              {["Experience", "Skills", "Projects", "Education"].map(
                (item, index) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  >
                    <button
                      onClick={() => {
                        const element = document.getElementById(item.toLowerCase());
                        if (element) {
                          element.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="group flex items-center text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all mr-4" />
                      <span className="text-sm uppercase tracking-widest">
                        {item}
                      </span>
                    </button>
                  </motion.li>
                )
              )}
            </ul>
          </motion.nav>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-4 pt-4"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {[
              {
                href: "https://github.com/vladdpaunescu",
                icon: Github,
                label: "GitHub",
              },
              {
                href: "https://www.linkedin.com/in/vladdpaunescu",
                icon: Linkedin,
                label: "LinkedIn",
              },
              {
                href: "https://gitlab.com/vladdpaunescu",
                icon: Gitlab,
                label: "GitLab",
              },
              {
                href: "mailto:vlad.paunescu.96@gmail.com",
                icon: Mail,
                label: "Email",
              },
              { href: "tel:+40752524881", icon: Phone, label: "Phone" },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target={social.label !== "Email" && social.label !== "Phone" ? "_blank" : undefined}
                rel={social.label !== "Email" && social.label !== "Phone" ? "noopener noreferrer" : undefined}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={social.label}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              >
                <social.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Column - About */}
        <motion.div
          className="space-y-6"
          id="about"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          <motion.p
            className="text-lg leading-relaxed text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            I&apos;m a software engineer with practical experience in{" "}
            <span className="text-foreground font-medium">automation</span> and{" "}
            <span className="text-foreground font-medium">
              model-based development
            </span>{" "}
            within automotive systems, as well as{" "}
            <span className="text-foreground font-medium">web development</span>.
            I have contributed to real-world projects involving system
            integration, tooling, workflow optimization, and building modern
            web applications.
          </motion.p>

          <motion.p
            className="text-lg leading-relaxed text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            At my previous role at{" "}
            <span className="text-primary font-medium">e-novation GmbH</span>,
            I contributed to the development and integration of software
            components across{" "}
            <span className="text-foreground font-medium">
              7 automotive projects
            </span>{" "}
            for OEM and Tier 1 customers, working with industry standards such
            as{" "}
            <span className="text-foreground font-medium">ISO 26262</span> and{" "}
            <span className="text-foreground font-medium">AUTOSAR</span>.
          </motion.p>

          <motion.p
            className="text-lg leading-relaxed text-muted-foreground"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            I&apos;m comfortable taking ownership of tasks, collaborating in
            team environments, and adapting quickly to new technologies. I focus
            on building{" "}
            <span className="text-foreground font-medium">
              efficient solutions
            </span>{" "}
            and understanding systems at a deeper level.
          </motion.p>

          <motion.div
            className="flex items-center gap-2 text-muted-foreground pt-4"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <MapPin className="w-4 h-4" />
            <span>Brasov, Romania</span>
          </motion.div>

          <motion.div
            className="pt-4"
            variants={fadeInUp}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a href="mailto:vlad.paunescu.96@gmail.com">Get in Touch</a>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
