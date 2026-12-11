import { GOODREADS_PROFILE, getShelves, type Book } from "@/lib/goodreads";

type Kind = "now" | "read" | "next";
const LABEL: Record<Kind, string> = { now: "Reading", read: "Read", next: "Up next" };
const READ_SHOWN = 10;

// The row must fit the content column. Phones scroll the row, so they show more;
// from lg up to xl the column is narrow, so Read and Up next show fewer there.
function visibility(kind: Kind, i: number): string {
  if (kind === "read") {
    if (i >= 8) return "hidden xl:contents";
    if (i >= 4) return "contents lg:hidden xl:contents";
  }
  if (kind === "next" && i >= 2) return "contents lg:hidden xl:contents";
  return "contents";
}

function Cover({ book, kind }: { book: Book; kind: Kind }) {
  const size = kind === "now" ? "h-[51px] w-[34px]" : "h-[42px] w-[28px]";
  const look =
    kind === "now"
      ? "outline outline-[1.5px] outline-offset-2 outline-accent"
      : kind === "next"
        ? "opacity-45 grayscale-[.35] transition group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100"
        : "";
  return (
    <a
      href={book.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${book.title} by ${book.author} (${LABEL[kind]})`}
      className="group relative block flex-none rounded-[3px]"
    >
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+10px)] left-[-6px] z-10 hidden w-[220px] rounded-lg border border-line-strong bg-line px-2.5 py-2 text-xs leading-snug shadow-lg lg:group-hover:block lg:group-focus-visible:block"
      >
        <span className="block font-semibold text-ink">{book.title}</span>
        <span className="block text-muted">
          {book.author} · {LABEL[kind]}
        </span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny remote covers; no optimisation needed */}
      <img
        src={book.cover}
        alt=""
        width={kind === "now" ? 34 : 28}
        height={kind === "now" ? 51 : 42}
        loading="lazy"
        className={`${size} rounded-[3px] object-cover ${look}`}
      />
    </a>
  );
}

function Group({ kind, books }: { kind: Kind; books: Book[] }) {
  return (
    <div className="flex flex-none items-center gap-2.5">
      <span className="whitespace-nowrap text-xs tracking-wide text-muted">{LABEL[kind]}</span>
      <div className="flex items-center gap-1.5">
        {books.map((b, i) => (
          <span key={b.url || b.title} className={visibility(kind, i)}>
            <Cover book={b} kind={kind} />
          </span>
        ))}
      </div>
    </div>
  );
}

const Divider = () => <span aria-hidden className="h-[34px] w-px flex-none bg-line-strong" />;

export async function ReadingStrip() {
  const { reading, read, next } = await getShelves();
  const groups = [
    { kind: "now" as const, books: reading },
    { kind: "read" as const, books: read.slice(0, READ_SHOWN) },
    { kind: "next" as const, books: next },
  ].filter((g) => g.books.length > 0);
  if (groups.length === 0) return null;
  const total = reading.length + read.length + next.length;

  return (
    <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3.5">
      <div
        className="flex items-center gap-3.5 overflow-x-auto px-0.5 py-1.5 [scrollbar-width:none] lg:flex-1 lg:justify-between lg:overflow-visible"
        aria-label="Books on my Goodreads shelves"
      >
        {groups.map((g, i) => (
          <div key={g.kind} className="flex flex-none items-center gap-3.5 lg:contents">
            {i > 0 && <Divider />}
            <Group kind={g.kind} books={g.books} />
          </div>
        ))}
      </div>
      <a
        href={GOODREADS_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-none whitespace-nowrap text-[13px] text-accent hover:text-accent-hover"
      >
        All {total} →
      </a>
    </div>
  );
}
