import { describe, it, expect } from "vitest";
import { isActive } from "./nav";

describe("isActive", () => {
  it("matches exact path", () => {
    expect(isActive("/projects", "/projects")).toBe(true);
  });
  it("ignores a trailing slash", () => {
    expect(isActive("/projects/", "/projects")).toBe(true);
  });
  it("does not match different paths", () => {
    expect(isActive("/", "/projects")).toBe(false);
    expect(isActive("/projects", "/")).toBe(false);
  });
});
