import { FEATURED_PROJECTS } from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-accent">
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            ผลงานและเว็บแอปพลิเคชัน
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            โปรเจกต์ที่พัฒนาและ Deploy ใช้งานจริง พร้อมลิงก์สำหรับทดลองใช้งาน
          </p>
        </div>

        {FEATURED_PROJECTS.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-card p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              ยังไม่มีรายการโปรเจกต์ในขณะนี้
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              เพิ่มข้อมูลโปรเจกต์ได้ที่ src/data/portfolio.ts
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
