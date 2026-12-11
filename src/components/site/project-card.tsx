import type { Project } from "@/content/site";
import { Tags } from "@/components/site/tags";

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const metric = (
    <div className="font-display text-[26px] font-bold leading-tight text-accent">
      {project.metric}
    </div>
  );

  if (compact) {
    return (
      <article className="flex flex-col gap-2 rounded-[14px] border border-line p-[22px]">
        {metric}
        <h3 className="text-[17px] font-semibold text-ink">{project.title}</h3>
        <p className="text-sm text-muted">{project.summary}</p>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-2 rounded-[14px] border border-line bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[13px] text-muted">
        <span>
          {project.date} · {project.role}
        </span>
        {project.links.length > 0 && (
          <span className="flex gap-4">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent transition-colors hover:text-accent-hover"
              >
                {l.label}
              </a>
            ))}
          </span>
        )}
      </div>
      <div className="font-display text-[28px] font-bold leading-tight text-accent">
        {project.metric}
      </div>
      <h3 className="text-lg font-semibold text-ink">{project.title}</h3>
      <p className="text-[15px] text-ink-2">{project.description}</p>
      <div className="mt-1">
        <Tags items={project.tags} />
      </div>
    </article>
  );
}
