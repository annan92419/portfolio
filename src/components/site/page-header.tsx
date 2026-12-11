export function PageHeader({ title, lede }: { title: string; lede: string }) {
  return (
    <header className="flex flex-col gap-3.5 border-b border-line px-4 pb-9 pt-10 md:px-16 md:pt-14">
      <h1 className="font-display text-[38px] font-bold leading-[1.05] tracking-[-0.02em] text-ink md:text-5xl">
        {title}
      </h1>
      <p className="max-w-[760px] text-lg text-ink-2">{lede}</p>
    </header>
  );
}
