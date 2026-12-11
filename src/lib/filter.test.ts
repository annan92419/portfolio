import { describe, it, expect } from "vitest";
import { projects } from "@/content/site";
import { filterProjects } from "./filter";

const slugs = (c: Parameters<typeof filterProjects>[1]) =>
  filterProjects(projects, c).map((p) => p.slug);

describe("filterProjects", () => {
  it("keeps all projects in order for All", () => {
    expect(filterProjects(projects, "All")).toHaveLength(7);
    expect(slugs("All")).toEqual(projects.map((p) => p.slug));
  });
  it("filters NLP", () => {
    expect(slugs("NLP")).toEqual(["airline"]);
  });
  it("filters Medical imaging", () => {
    expect(slugs("Medical imaging")).toEqual(["inpainting", "retinanet"]);
  });
  it("filters Algorithms", () => {
    expect(slugs("Algorithms")).toEqual(["vertex-cover"]);
  });
});
