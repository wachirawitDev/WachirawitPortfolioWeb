import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
            Tech Stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            ทักษะและเทคโนโลยีที่ใช้จริง
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            จัดกลุ่มตามบทบาทการใช้งานจริงในงานพัฒนาซอฟต์แวร์และโปรเจกต์
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`skill-cat-${group.id}`}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3
                id={`skill-cat-${group.id}`}
                className="text-base font-semibold text-card-foreground"
              >
                {group.category}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {group.description}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-1.5 text-xs"
                  >
                    <span className="font-mono font-medium text-foreground">
                      {skill.name}
                    </span>
                    {skill.context && (
                      <span className="text-muted-foreground">
                        · {skill.context}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
