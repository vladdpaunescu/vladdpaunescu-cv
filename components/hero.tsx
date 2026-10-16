"use client";

import Image from "next/image";
import { Github, Gitlab, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { AboutCode } from "@/components/about-code";

const socials = [
  { href: "https://github.com/vladdpaunescu", icon: Github, label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/vladdpaunescu", icon: Linkedin, label: "LinkedIn", external: true },
  { href: "https://gitlab.com/vladdpaunescu", icon: Gitlab, label: "GitLab", external: true },
  { href: "mailto:vlad.paunescu.96@gmail.com", icon: Mail, label: "Email", external: false },
  { href: "tel:+40752524881", icon: Phone, label: "Phone", external: false },
];

// Underdamped second-order step response, the curve a Simulink scope shows
// when a controller settles on a new setpoint.
const TRACE_WIDTH = 1200;
const STEP_X = 260;
const BASE_Y = 86;
const SETPOINT_Y = 38;

function stepResponsePath() {
  const zeta = 0.28;
  const omegaD = Math.sqrt(1 - zeta * zeta);
  const points = [`M0 ${BASE_Y}`, `L${STEP_X} ${BASE_Y}`];
  for (let x = STEP_X; x <= TRACE_WIDTH; x += 6) {
    const t = ((x - STEP_X) / (TRACE_WIDTH - STEP_X)) * 18;
    const y =
      1 -
      Math.exp(-zeta * t) *
        (Math.cos(omegaD * t) + (zeta / omegaD) * Math.sin(omegaD * t));
    points.push(`L${x} ${(BASE_Y - y * (BASE_Y - SETPOINT_Y)).toFixed(2)}`);
  }
  return points.join(" ");
}

const tracePath = stepResponsePath();

const nameLines = ["Vlad-Ioan", "Paunescu"];

export function Hero() {
  const reduceMotion = useReducedMotion();
  // The server always renders the hidden start state, so reduced motion
  // shortens the transition to zero instead of skipping the animation.
  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: reduceMotion ? { duration: 0 } : { duration: 0.6, delay },
  });

  return (
    <section id="top" className="md:min-h-screen flex flex-col px-6 md:px-12 lg:px-24 pt-20 pb-10 md:pt-24 md:pb-20">
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col justify-center pt-6 md:pt-10">
        <div className="flex items-end gap-4 md:gap-6">
          <motion.div
            className="w-16 h-16 sm:w-20 sm:h-20 md:w-28 md:h-28 shrink-0 rounded-full overflow-hidden ring-1 ring-border mb-1 md:mb-3"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={
              reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 20 }
            }
          >
            <Image
              src="/profile.jpg"
              alt="Vlad-Ioan Paunescu"
              width={200}
              height={200}
              className="w-full h-full object-cover"
              priority
            />
          </motion.div>
          <h1
            aria-label="Vlad-Ioan Paunescu"
            className="font-stretch-expanded font-black tracking-tight leading-[0.92] text-foreground text-[clamp(2.25rem,9.5vw,6.75rem)]"
          >
            {nameLines.map((line, lineIndex) => (
              <span key={line} aria-hidden="true" className="block overflow-hidden pb-[0.06em]">
                {[...line].map((char, charIndex) => (
                  <motion.span
                    key={charIndex}
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.7,
                            delay: 0.15 + lineIndex * 0.12 + charIndex * 0.035,
                            ease: [0.2, 0.7, 0.2, 1],
                          }
                    }
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>
        </div>

        <svg
          viewBox={`0 0 ${TRACE_WIDTH} 100`}
          preserveAspectRatio="none"
          className="w-full h-14 md:h-24 mt-6 md:mt-8"
          aria-hidden="true"
        >
          <line
            x1={STEP_X}
            x2={TRACE_WIDTH}
            y1={SETPOINT_Y}
            y2={SETPOINT_Y}
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="4 6"
            vectorEffect="non-scaling-stroke"
          />
          <motion.path
            d={tracePath}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 1.6, delay: 0.7, ease: [0.3, 0, 0.2, 1] }
            }
          />
        </svg>

        <div className="grid lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-16 mt-6 md:mt-10">
          <motion.div className="min-w-0 space-y-5" {...reveal(1.1)}>
            <div>
              <p className="font-stretch-semi-expanded text-xl md:text-2xl font-semibold text-primary">
                Junior Software Engineer
              </p>
              <p className="text-muted-foreground mt-1 text-base md:text-lg">
                Model-based development, automotive systems and web development
              </p>
            </div>

            <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-prose">
              I&apos;m a software engineer with practical experience in{" "}
              <span className="text-foreground">automation</span> and{" "}
              <span className="text-foreground">model-based development</span>{" "}
              within automotive systems, as well as{" "}
              <span className="text-foreground">web development</span>.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-prose">
              My path started with a web development apprenticeship at Digital
              Nation, followed by over two years at{" "}
              <span className="text-foreground">e-novation GmbH</span>{" "}
              on 7 automotive projects under ISO 26262 and AUTOSAR. I&apos;m now
              leading a team of 6 as Project Manager on HeRo, an HR platform for{" "}
              <span className="text-foreground">BEST Brasov</span>.
            </p>

            <p className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-prose">
              I&apos;m comfortable taking ownership, collaborating across teams,
              and adapting quickly to new technologies.
            </p>

            <p className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              Brasov, Romania
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <Button asChild size="lg" className="font-semibold">
                <a href="mailto:vlad.paunescu.96@gmail.com">Get in touch</a>
              </Button>
              <ul className="flex items-center gap-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      className="flex p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            className="min-w-0 self-start rounded-md border border-border bg-card overflow-hidden"
            {...reveal(1.25)}
          >
            <AboutCode startDelay={reduceMotion ? 0 : 1600} instant={!!reduceMotion} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
