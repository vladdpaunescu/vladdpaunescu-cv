import { SectionHeading } from "@/components/section-heading";

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="px-6 md:px-12 lg:px-24 py-10 md:py-20 scroll-mt-16">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[15rem_1fr] gap-6 md:gap-10 lg:gap-12">
        <SectionHeading>{title}</SectionHeading>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
