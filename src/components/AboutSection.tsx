import { GraduationCap } from "lucide-react";
import { EDUCATION_HISTORY, PERSONAL_INFO } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
              About &amp; Background
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              เกี่ยวกับตัวผม
            </h2>

            <div className="mt-4 space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed break-words">
              {PERSONAL_INFO.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <GraduationCap className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
              <h3>ประวัติการศึกษา (Education)</h3>
            </div>

            <div className="mt-4 space-y-4">
              {EDUCATION_HISTORY.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h4 className="text-base font-semibold text-card-foreground break-words">
                      {edu.institution}
                    </h4>
                    <span className="inline-flex items-center rounded-md border border-border bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-semibold text-accent">
                      GPAX {edu.gpax}
                    </span>
                  </div>

                  <p className="mt-1.5 text-sm text-foreground/90 break-words">
                    {edu.degree}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{edu.status}</span>
                    <span aria-hidden="true">•</span>
                    <span>{edu.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
