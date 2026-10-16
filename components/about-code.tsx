"use client";

import { useEffect, useState } from "react";

type Token = { text: string; className?: string };

const str = "text-primary";
const key = "text-signal";

const tokens: Token[] = [
  { text: "// currently building", className: "text-muted-foreground italic" },
  { text: "\nconst " },
  { text: "engineer", className: "text-foreground font-medium" },
  { text: " = {\n  " },
  { text: "name", className: key },
  { text: ": " },
  { text: '"Vlad-Ioan Paunescu"', className: str },
  { text: ",\n  " },
  { text: "role", className: key },
  { text: ": " },
  { text: '"Software Engineer"', className: str },
  { text: ",\n  " },
  { text: "stack", className: key },
  { text: ": [" },
  { text: '"React"', className: str },
  { text: ", " },
  { text: '"Next.js"', className: str },
  { text: ", " },
  { text: '"TypeScript"', className: str },
  { text: "],\n  " },
  { text: "focus", className: key },
  { text: ": [" },
  { text: '"automotive systems"', className: str },
  { text: ", " },
  { text: '"web dev"', className: str },
  { text: "],\n};" },
];

const fullText = tokens.map((t) => t.text).join("");
const CHARS_PER_SECOND = 140;

function renderTokens(count: number) {
  const out: React.ReactNode[] = [];
  let remaining = count;
  for (let i = 0; i < tokens.length && remaining > 0; i++) {
    const { text, className } = tokens[i];
    const part = text.slice(0, remaining);
    remaining -= part.length;
    out.push(
      <span key={i} className={className}>
        {part}
      </span>
    );
  }
  return out;
}

interface AboutCodeProps {
  startDelay: number;
  instant: boolean;
}

export function AboutCode({ startDelay, instant }: AboutCodeProps) {
  const [count, setCount] = useState(0);
  const done = count >= fullText.length;

  useEffect(() => {
    if (instant) {
      setCount(fullText.length);
      return;
    }
    let frame = 0;
    let start = 0;
    const timer = setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const next = Math.floor(((now - start) / 1000) * CHARS_PER_SECOND);
        setCount(Math.min(next, fullText.length));
        if (next < fullText.length) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, startDelay);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [instant, startDelay]);

  return (
    <>
      <p className="flex items-center justify-between px-4 py-2.5 border-b border-border text-xs text-muted-foreground font-mono">
        about.ts
        <span className={`transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
          compiled
        </span>
      </p>
      <pre className="relative p-3 sm:p-4 text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto">
        <span className="sr-only">{fullText}</span>
        {/* The invisible copy keeps the box at its final size while typing. */}
        <code aria-hidden="true" className="invisible block">
          {fullText}
        </code>
        <code aria-hidden="true" className="absolute inset-0 p-3 sm:p-4 block">
          {renderTokens(count)}
          <span
            className={`inline-block w-[0.55em] h-[1.1em] -mb-[0.2em] ml-px bg-primary ${
              done ? "animate-caret" : ""
            }`}
          />
        </code>
      </pre>
    </>
  );
}
