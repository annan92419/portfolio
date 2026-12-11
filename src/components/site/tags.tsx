export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line-strong px-[11px] py-[3px] text-[13px] text-ink-2"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
