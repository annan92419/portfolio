import type { Stat } from "@/content/site";

export function StatRow({
  stats,
  variant,
}: {
  stats: Stat[];
  variant: "strip" | "ruled";
}) {
  if (variant === "strip") {
    return (
      <dl className="mx-4 grid grid-cols-2 border-y border-line md:mx-16 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="py-5 pr-4 md:py-[22px]">
            <dd className="font-display text-[26px] font-bold leading-tight text-ink md:text-[30px]">
              {s.value}
            </dd>
            <dt className="text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className="divide-y divide-line border-y border-line">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex items-baseline justify-between gap-4 py-3"
        >
          <dt className="text-sm text-muted">{s.label}</dt>
          <dd className="font-display text-xl font-bold text-ink">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
