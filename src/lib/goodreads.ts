import snapshot from "@/content/reading-snapshot.json";

/**
 * Goodreads retired its shelf RSS feeds in October 2026. A shelf's public widget
 * (review/custom_widget) still lists its books, newest first, with no login or key.
 */

export type Shelf = "currently-reading" | "read" | "to-read";
export type Book = { title: string; author: string; cover: string; url: string };
export type Shelves = { reading: Book[]; read: Book[]; next: Book[] };

export const GOODREADS_USER_ID = "173107363";
export const GOODREADS_PROFILE = `https://www.goodreads.com/user/show/${GOODREADS_USER_ID}`;

// Goodreads caches a widget by its id, so every shelf needs an id of its own.
const WIDGET_IDS: Record<Shelf, number> = { "currently-reading": 7301, read: 7302, "to-read": 7303 };
const REVALIDATE_SECONDS = 6 * 60 * 60;

const decode = (s: string) =>
  s
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();

/** Parse the widget's JavaScript response. Throws if it lists a different shelf. */
export function parseWidget(script: string, shelf: Shelf): Book[] {
  const code = /var widget_code = '((?:[^'\\]|\\.)*)'/.exec(script)?.[1];
  if (code === undefined) throw new Error(`Goodreads ${shelf}: no widget code`);
  const html = code.replace(/\\(.)/g, (_, c: string) => (c === "n" ? "\n" : c));

  const listed = /\/review\/list\/[^"]*?[?&;]shelf=([^"&]*)/.exec(html)?.[1];
  if (listed !== shelf) throw new Error(`Goodreads ${shelf}: widget lists ${listed ?? "no shelf"}`);

  const books: Book[] = [];
  for (const entry of html.split('<div class="gr_custom_each_container_').slice(1)) {
    const title = /gr_custom_title_[^>]*>\s*<a[^>]*>([^<]*)<\/a>/.exec(entry)?.[1];
    if (!title) continue;
    const author = /gr_custom_author_[^>]*>\s*by\s*<a[^>]*>([^<]*)<\/a>/.exec(entry)?.[1] ?? "";
    const img = /<img[^>]*src="([^"]*)"/.exec(entry)?.[1] ?? "";
    const id = /\/books\/\d+[a-z]?\/(\d+)\./.exec(img)?.[1];
    const review = /gr_custom_title_[^>]*>\s*<a[^>]*href="([^"?]*)/.exec(entry)?.[1] ?? "";
    books.push({
      title: decode(title),
      author: decode(author),
      cover: img.replace(/\._S[XY]\d+_/, "._SY120_"),
      url: id ? `https://www.goodreads.com/book/show/${id}` : review,
    });
  }
  return books;
}

async function fetchShelf(shelf: Shelf): Promise<Book[]> {
  const query = new URLSearchParams({
    shelf,
    num_books: "100",
    sort: "date_added",
    order: "d",
    show_author: "1",
    show_cover: "1",
    show_title: "1",
    widget_id: String(WIDGET_IDS[shelf]),
  });
  const res = await fetch(`https://www.goodreads.com/review/custom_widget/${GOODREADS_USER_ID}?${query}`, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; jesseannan.dev reading list)" },
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Goodreads ${shelf}: HTTP ${res.status}`);
  return parseWidget(await res.text(), shelf);
}

/** Each shelf live from Goodreads, or from the saved snapshot if that shelf can't be read. */
export async function getShelves(): Promise<Shelves> {
  const shelves: Shelf[] = ["currently-reading", "read", "to-read"];
  const results = await Promise.allSettled(shelves.map(fetchShelf));
  const [reading, read, next] = results.map((r, i) => {
    if (r.status === "fulfilled") return r.value;
    console.error(r.reason);
    return (snapshot as Record<Shelf, Book[]>)[shelves[i]];
  });
  return { reading, read, next };
}
