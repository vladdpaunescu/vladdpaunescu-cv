const links = [
  { href: "https://github.com/vladdpaunescu", label: "GitHub", external: true },
  { href: "https://www.linkedin.com/in/vladdpaunescu", label: "LinkedIn", external: true },
  { href: "https://gitlab.com/vladdpaunescu", label: "GitLab", external: true },
  { href: "mailto:vlad.paunescu.96@gmail.com", label: "Email", external: false },
  { href: "tel:+40752524881", label: "Phone", external: false },
];

export function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-8 md:py-12 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Vlad-Ioan Paunescu
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
