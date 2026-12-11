import type { Project, ProjectCategory } from "@/content/site";

export function filterProjects(
  projects: Project[],
  category: "All" | ProjectCategory,
): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.categories.includes(category));
}
