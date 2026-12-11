"use client";

import { useState } from "react";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/content/site";
import { filterProjects } from "@/lib/filter";
import { ProjectCard } from "@/components/site/project-card";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<"All" | ProjectCategory>("All");
  const shown = filterProjects(projects, category);

  return (
    <div className="px-4 pb-14 pt-7 md:px-16">
      <h2 className="sr-only">All projects</h2>
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((c) => {
          const active = c === category;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(c)}
              className={
                active
                  ? "rounded-full bg-ink px-4 py-2 text-sm font-semibold text-ground"
                  : "rounded-full border border-line-strong px-4 py-2 text-sm text-ink-2 transition-colors hover:border-accent hover:text-accent-hover"
              }
            >
              {c}
            </button>
          );
        })}
      </div>
      {shown.length === 0 ? (
        <p className="mt-6 text-muted">No projects in this category yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} compact={false} />
          ))}
        </div>
      )}
    </div>
  );
}
