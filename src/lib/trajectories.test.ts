import { generateScene, toPath } from "./trajectories";

const s = generateScene();
test("deterministic", () => expect(generateScene(7)).toEqual(s));
test("six agents, two focal", () => { expect(s.agents).toHaveLength(6); expect(s.agents.filter(a => a.focal)).toHaveLength(2); });
test("8 observed points each", () => s.agents.forEach(a => expect(a.observed).toHaveLength(8)));
test("focal agents have 20 futures of 13 points (start + 12 steps)", () => s.agents.filter(a => a.focal).forEach(a => { expect(a.futures).toHaveLength(20); a.futures.forEach(f => expect(f).toHaveLength(13)); }));
test("non-focal have no futures", () => s.agents.filter(a => !a.focal).forEach(a => expect(a.futures).toEqual([])));
test("colors", () => expect(s.agents.filter(a => a.focal).map(a => a.color)).toEqual(["#ff7a59","#ffd166"]));
test("toPath", () => expect(toPath([[1,2],[3.25,4]])).toBe("M1.0 2.0 L3.3 4.0"));
