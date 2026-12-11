import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseWidget } from "./goodreads";
import snapshot from "@/content/reading-snapshot.json";

const fixture = (name: string) => readFileSync(join(__dirname, "__fixtures__", name), "utf8");

test("parses a shelf widget into books with covers and book links", () => {
  const books = parseWidget(fixture("goodreads-read.js.txt"), "read");
  expect(books).toHaveLength(14);
  expect(books[0]).toEqual({
    title: "Outliers: The Story of Success",
    author: "Malcolm Gladwell",
    cover: expect.stringMatching(/^https:\/\/i\.gr-assets\.com\/.+\._SY120_\.jpg$/),
    url: expect.stringMatching(/^https:\/\/www\.goodreads\.com\/book\/show\/\d+$/),
  });
});

test("decodes entities in titles", () => {
  const books = parseWidget(fixture("goodreads-read.js.txt"), "read");
  expect(books.map((b) => b.title)).toContain("The Wise Man's Fear");
});

test("rejects a widget that lists a different shelf (Goodreads caches by widget id)", () => {
  expect(() => parseWidget(fixture("goodreads-read.js.txt"), "currently-reading")).toThrow(/widget lists read/);
});

test("rejects a response with no widget code", () => {
  expect(() => parseWidget("<html>Page not found</html>", "read")).toThrow(/no widget code/);
});

test("snapshot fallback has every shelf with covers", () => {
  for (const shelf of ["currently-reading", "read", "to-read"] as const) {
    const books = snapshot[shelf];
    expect(books.length).toBeGreaterThan(0);
    for (const b of books) expect(b.cover).toMatch(/^https:\/\//);
  }
});
