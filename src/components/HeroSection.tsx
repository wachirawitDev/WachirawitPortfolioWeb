import { ArrowDown, Calendar, FileText, MapPin } from "lucide-react";
import { AVAILABILITY_PERIODS, PERSONAL_INFO } from "@/data/portfolio";
import { GitHubIcon } from "@/components/GitHubIcon";
import { ProfileImage } from "@/components/ProfileImage";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_280px] lg:gap-12">
          <div className="min-w-0 order-2 md:order-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 font-mono font-medium text-accent">
                <span
                  className="h-2 w-2 rounded-full bg-accent"
                  aria-hidden="true"
                />
                {PERSONAL_INFO.role}
              </span>
              <span aria-hidden="true" className="text-border">
                |
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem] lg:leading-[1.18] break-words"
            >
              {PERSONAL_INFO.displayNameTh}
            </h1>
            <p className="mt-1 font-mono text-sm sm:text-base text-muted-foreground">
              {PERSONAL_INFO.fullNameEn}
            </p>

            <p className="mt-4 max-w-2xl text-base text-muted-foreground leading-relaxed break-words">
              {PERSONAL_INFO.headlineSummary}
            </p>

            {/* Availability strip: visible within 10 seconds */}
            <div
              aria-label="ช่วงเวลาที่พร้อมปฏิบัติงาน"
              className="mt-6 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Calendar className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                <span>ช่วงเวลาที่พร้อมปฏิบัติงาน (Availability)</span>
              </div>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {AVAILABILITY_PERIODS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-border bg-background px-3.5 py-2.5"
                  >
                    <dt className="text-xs text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-medium text-foreground">
                      {item.period}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Primary CTAs */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
              >
                <span>ดูผลงาน (Projects)</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
              >
                <FileText className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                <span>เปิด Resume PDF</span>
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="order-1 md:order-2 flex justify-start md:justify-end">
            <ProfileImage
              src={PERSONAL_INFO.profileImagePath}
              alt={`${PERSONAL_INFO.displayNameTh} (${PERSONAL_INFO.fullNameEn}) — ${PERSONAL_INFO.role}`}
              initials={PERSONAL_INFO.initials}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
