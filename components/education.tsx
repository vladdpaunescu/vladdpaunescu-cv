import { Section } from "@/components/section";

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="md:grid md:grid-cols-[10rem_1fr] md:gap-x-8">
        <p className="mb-1 md:mb-0 md:pt-1 text-sm text-muted-foreground tabular-nums">
          Oct 2023 — Present
        </p>
        <div className="relative md:border-l md:border-border md:pl-8">
          <span
            aria-hidden="true"
            className="hidden md:block absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-primary bg-primary"
          />
          <h3 className="text-lg md:text-xl font-semibold leading-snug text-foreground">
            Bachelor of Science in Automatics & Applied Computer Science
          </h3>
          <p className="mt-1 text-muted-foreground">
            Faculty of Electrical Engineering & Computer Science
          </p>
          <p className="text-muted-foreground">
            {'"Transilvania" University, Brasov'}
          </p>
        </div>
      </div>
    </Section>
  );
}
