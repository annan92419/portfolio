import Link from "next/link";
import type { LinkItem } from "@/content/site";

export function Section({
  title,
  action,
  children,
  id,
}: {
  title: string;
  action?: LinkItem;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="grid grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 md:px-16 md:py-11"
    >
      <div className="flex flex-col gap-2">
        <h2 className="font-display text-[28px] font-bold leading-tight text-ink md:text-[32px]">
          {title}
        </h2>
        {action && (
          <Link
            href={action.href}
            className="text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
          >
            {action.label} →
          </Link>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
