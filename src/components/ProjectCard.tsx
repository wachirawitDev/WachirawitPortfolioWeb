import { ArrowUpRight, Code2 } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight text-card-foreground break-words">
            {project.title}
          </h3>
          {project.status && (
            <span className="shrink-0 rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-muted-foreground">
              {project.status}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed break-words">
          {project.summary}
        </p>

        <p className="mt-3 text-xs sm:text-sm text-foreground/90 leading-relaxed break-words">
          <span className="font-medium text-foreground">บทบาท: </span>
          {project.role}
        </p>

        <ul
          aria-label={`เทคโนโลยีที่ใช้ใน ${project.title}`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-4">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs sm:text-sm font-medium text-accent-foreground transition-colors duration-150 hover:bg-accent-hover"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </a>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs sm:text-sm font-medium text-foreground transition-colors duration-150 hover:bg-muted"
          >
            <Code2 className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <span>GitHub Repo</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 font-mono text-xs text-muted-foreground">
            <Code2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>GitHub Repo (เตรียมอัปเดตลิงก์)</span>
          </span>
        )}
      </div>
    </article>
  );
}
