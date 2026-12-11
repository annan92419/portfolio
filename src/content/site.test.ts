import { createHash } from "node:crypto";
import * as site from "./site";
const all = JSON.stringify(site);
const FORBIDDEN = ["Competitive","3.78","Willey","Suttle Math"];
// SHA-256 hashes of private terms (lowercased), so the terms never appear in the repo.
const PRIVATE_HASHES = new Set([
  "6b27c4b4fbebdbe2bb84e8f34391db10b12ee02e41aeaf1543e6af916ed00781",
  "f1221d16c67b153a00c920f24cb67f6ea7929bf820a584b51eeee7cb75253e28",
  "fca7737c30a10e780333b54ce25265e5a55b371116144f32b2da70ca1da7da89",
  "29f76b3bd0d69ec135b6e7f610b668413546fafcfb11a56cc52cb8dd1e394770",
  "58c5c7b981e9c066a5f7bebea6eadadfa9e61c3b087f49a4274db017265474d5",
  "6ec4183c714c982912fabdeb92c694a337334e2ad54c5e5140daf3f866be6378",
  "6a43880421cb826b4a9b9f71ece2883815bf0f624b28db1cb10bcbdc2ac05b4f",
  "c082456a7766e23a18db084cd34b6ff510baef506548b897cc80e9b7d3e121c8",
]);
const sha = (t: string) => createHash("sha256").update(t).digest("hex");

test("no forbidden strings", () => {
  for (const f of FORBIDDEN) expect(all).not.toContain(f);
  const words = all.toLowerCase().match(/[a-z0-9-]+/g) ?? [];
  const hits: string[] = [];
  for (let n = 1; n <= 4; n++)
    for (let i = 0; i + n <= words.length; i++) {
      const gram = words.slice(i, i + n).join(" ");
      if (PRIVATE_HASHES.has(sha(gram))) hits.push(sha(gram));
    }
  expect(hits).toEqual([]);
});
test("home project order only references featured projects", () => {
  for (const slug of site.homeProjectOrder) {
    const p = site.projects.find(x => x.slug === slug);
    expect(p, slug).toBeDefined();
    expect(p?.featured).toBe(true);
  }
});
test("internship wording is exact", () => expect(site.profile.internship).toBe("Open to (research) internships: Summer"));
test("GPA and award names", () => { expect(all).toContain("3.79"); expect(site.awards.map(a => a.title)).toContain("Wiley M. Suttles Math Award"); expect(site.awards).toHaveLength(5); });
test("seven projects newest first with the spec metrics", () => {
  expect(site.projects.map(p => p.metric)).toEqual(["62 → 72 of 76","20.49 dB masked PSNR","2nd best project","2nd of 28 teams","94% mAP","80.4% accuracy","R² 0.77–0.79"]);
  expect(site.projects.filter(p => p.featured).map(p => p.slug)).toEqual(["vertex-cover","inpainting","xfpl","retinanet"]);
});
test("home facts", () => expect(site.homeFacts.map(f => f.value)).toEqual(["2030","300+","6","5"]));
test("six CS terms plus the math lab", () => expect(site.teaching.terms).toHaveLength(7));
test("no publications listed yet", () => expect(site.publications).toEqual([]));
test("interests split", () => {
  expect(site.research.workingOn).toEqual(["Multi-agent trajectory prediction","Probabilistic spatial-temporal models","Generative models"]);
  expect(site.research.buildingToward).toEqual(["Human behaviour modelling","Sports research","Robotics","Path planning","Tracking and human pose"]);
  for (const i of [...site.research.workingOn, ...site.research.buildingToward]) expect(i).not.toMatch(/approximation|linear|integer/i);
});
test("every link is absolute https, mailto or a site path", () => { for (const m of all.matchAll(/"href":"([^"]+)"/g)) expect(m[1]).toMatch(/^(https:\/\/|mailto:|\/)/); });
