import { about, type Race } from "@/content/site";

const LABEL: Record<Race["status"], string> = { raced: "Raced", next: "Up next" };

function RaceCard({ race }: { race: Race }) {
  const next = race.status === "next";
  return (
    <a
      href={race.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${race.title}, ${race.detail} (${LABEL[race.status]})`}
      className={`flex h-[51px] min-w-0 flex-1 items-center justify-between gap-3 rounded-lg border border-line-strong px-3.5 transition-colors hover:border-accent ${
        next ? "border-dashed opacity-70 hover:opacity-100" : ""
      }`}
    >
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-ink">{race.title}</span>
        <span className="block truncate text-xs text-muted">{race.detail}</span>
      </span>
      {!next && <span className="flex-none text-[13px] text-accent">↗</span>}
    </a>
  );
}

export function RaceStrip() {
  const groups = (["raced", "next"] as const)
    .map((status) => ({ status, races: about.races.filter((r) => r.status === status) }))
    .filter((g) => g.races.length > 0);
  if (groups.length === 0) return null;

  return (
    <div className="flex flex-col gap-2 py-1.5 lg:flex-row lg:items-center lg:gap-3.5" aria-label="Races">
      {groups.map((g, i) => (
        <div key={g.status} className="flex min-w-0 flex-1 items-center gap-3.5">
          {i > 0 && <span aria-hidden className="hidden h-[34px] w-px flex-none bg-line-strong lg:block" />}
          <span className="w-14 flex-none whitespace-nowrap text-xs tracking-wide text-muted lg:w-auto">
            {LABEL[g.status]}
          </span>
          <div className="flex min-w-0 flex-1 gap-2">
            {g.races.map((r) => (
              <RaceCard key={r.href} race={r} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
