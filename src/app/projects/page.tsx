import type { Metadata } from "next";
import { pages, projects } from "@/content/site";
import { PageHeader } from "@/components/site/page-header";
import { ProjectGrid } from "@/components/site/project-grid";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title={pages.projects.title}
        lede={pages.projects.lede}
      />
      <ProjectGrid projects={projects} />
    </>
  );
}
