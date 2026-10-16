import { Section } from "@/components/section";

interface Language {
  name: string;
  level: string;
  certificate?: string;
}

const languages: Language[] = [
  { name: "Romanian", level: "Native" },
  { name: "English", level: "Advanced", certificate: "Cambridge English Level 1 Certificate in ESOL International (B2), Dec 2021" },
  { name: "French", level: "Beginner" },
  { name: "German", level: "Beginner" },
];

export function Languages() {
  return (
    <Section id="languages" title="Languages">
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-5">
        {languages.map((lang) => (
          <div key={lang.name} className="border-l-2 border-border pl-4">
            <dt className="font-semibold text-foreground">{lang.name}</dt>
            <dd className="text-sm text-muted-foreground">{lang.level}</dd>
            {lang.certificate && (
              <dd className="mt-1 text-sm text-signal">{lang.certificate}</dd>
            )}
          </div>
        ))}
      </dl>
    </Section>
  );
}
