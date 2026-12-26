import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-card py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="text-xs sm:text-sm text-muted-foreground">
          <p className="font-medium text-foreground">
            {PERSONAL_INFO.displayNameTh} ({PERSONAL_INFO.fullNameEn})
          </p>
          <p className="mt-0.5">{PERSONAL_INFO.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-foreground"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-foreground"
          >
            Resume PDF
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="font-mono transition-colors duration-150 hover:text-foreground"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
