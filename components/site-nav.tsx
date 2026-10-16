"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";

const sections = ["Experience", "Skills", "Projects", "Education", "Languages"];

function useActiveSection() {
  const [active, setActive] = useState<string | null>(null);
  // After a menu click the clicked section stays highlighted until the reader
  // scrolls again, even when the page cannot scroll far enough to reach it.
  const clickPhase = useRef<"none" | "scrolling" | "pinned">("none");
  const settleTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const settle = useCallback(() => {
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => {
      clickPhase.current = "pinned";
    }, 150);
  }, []);

  const select = useCallback(
    (id: string | null) => {
      clickPhase.current = "scrolling";
      setActive(id);
      settle();
    },
    [settle]
  );

  useEffect(() => {
    const ids = sections.map((s) => s.toLowerCase());
    let frame = 0;

    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      // Short sections at the end can never reach the middle of the screen,
      // so the last one wins once the page is scrolled to the bottom.
      if (atBottom) {
        setActive(ids[ids.length - 1]);
        return;
      }
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (clickPhase.current === "scrolling") {
        settle();
        return;
      }
      clickPhase.current = "none";
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(settleTimer.current);
    };
  }, [settle]);

  return { active, select };
}

export function SiteNav() {
  const { active, select } = useActiveSection();
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const activeLabel = sections.find((s) => s.toLowerCase() === active);

  return (
    <motion.header
      className="fixed top-3 inset-x-0 z-50 px-4 flex justify-center pointer-events-none"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 0.6, delay: 0.2 }}
    >
      <div className="pointer-events-auto relative w-full max-w-md md:w-auto md:max-w-none">
        <nav
          aria-label="Sections"
          className="relative flex items-center gap-1 rounded-full border border-border bg-background/75 backdrop-blur-md p-1.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          <a
            href="#top"
            onClick={() => {
              select(null);
              setOpen(false);
            }}
            className="font-stretch-expanded font-black text-sm tracking-tight px-3 py-1.5 rounded-full text-foreground hover:text-primary transition-colors"
            aria-label="Back to top"
          >
            VP
          </a>

          <span aria-hidden="true" className="hidden md:block w-px h-4 bg-border mx-1" />

          <ul className="hidden md:flex items-center">
            {sections.map((item) => {
              const id = item.toLowerCase();
              const isActive = active === id;
              return (
                <li key={item}>
                  <a
                    href={`#${id}`}
                    onClick={() => select(id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative block px-3.5 py-1.5 text-sm rounded-full transition-colors ${
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-secondary ring-1 ring-border"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                      />
                    )}
                    <span className="relative">{item}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Phone: current section plus a menu toggle */}
          <div className="md:hidden flex-1 min-w-0 text-sm text-muted-foreground">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeLabel ?? "intro"}
                className="block truncate"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
              >
                {activeLabel ?? "Vlad-Ioan Paunescu"}
              </motion.span>
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="md:hidden flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-foreground"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            {open ? "Close" : "Menu"}
          </button>

          <motion.span
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-[2px] origin-left bg-primary"
            style={{ scaleX: progress }}
          />
        </nav>

        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-menu"
              className="md:hidden absolute top-full left-0 right-0 mt-2 rounded-2xl border border-border bg-background/95 backdrop-blur-md p-2 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: reduceMotion ? 0 : 0.2 }}
            >
              {sections.map((item, i) => {
                const id = item.toLowerCase();
                return (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={
                      reduceMotion ? { duration: 0 } : { delay: 0.04 * i, duration: 0.2 }
                    }
                  >
                    <a
                      href={`#${id}`}
                      onClick={() => {
                        select(id);
                        setOpen(false);
                      }}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base ${
                        active === id
                          ? "bg-secondary text-foreground"
                          : "text-muted-foreground"
                      }`}
                    >
                      {item}
                      {active === id && (
                        <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
                      )}
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
