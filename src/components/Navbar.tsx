import { FileText } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
] as const;

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-foreground transition-colors duration-150 hover:text-accent"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card text-xs">
              {PERSONAL_INFO.initials}
            </span>
            <span className="hidden xs:inline sm:inline">wachirawit.dev</span>
          </a>

          <nav
            aria-label="เมนูหลัก"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
            >
              <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-lg bg-accent px-3 py-1.5 text-xs sm:text-sm font-medium text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
            >
              Contact
            </a>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile quick navigation bar (keeps all 4 sections accessible without hiding in a menu) */}
        <nav
          aria-label="เมนูหลักบนมือถือ"
          className="flex md:hidden items-center justify-between border-t border-border py-2 text-xs font-medium text-muted-foreground"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded px-2 py-1 transition-colors duration-150 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
