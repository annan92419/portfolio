import type { Metadata } from "next";
import { awards, pages, teaching } from "@/content/site";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";

export const metadata: Metadata = { title: pages.teaching.title };

export default function TeachingPage() {
  return (
    <>
      <PageHeader title={pages.teaching.title} lede={pages.teaching.lede} />
      <Section title="Impact">
        <StatRow stats={teaching.impact} variant="ruled" />
      </Section>
      <Section title="Courses">
        <ul className="flex flex-col">
          {teaching.terms.map((t) => (
            <li
              key={`${t.when}-${t.course}`}
              className="grid grid-cols-1 gap-1 border-b border-line py-3.5 md:grid-cols-[140px_minmax(0,1fr)] md:gap-5"
            >
              <span className="whitespace-nowrap text-[15px] text-muted">
                {t.when}
              </span>
              <div>
                <div className="font-semibold text-ink">{t.course}</div>
                <div className="text-sm text-muted">{t.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="How I teach">
        <p className="max-w-[760px] text-ink-2">{teaching.approach}</p>
      </Section>
      <Section title="Honours">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {awards.map((w) => (
            <li
              key={w.title}
              className="rounded-xl border border-line px-[18px] py-4"
            >
              <div className="flex justify-between gap-3">
                {w.href ? (
                  <a href={w.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent">
                    {w.title}
                  </a>
                ) : (
                  <span className="font-semibold text-ink">{w.title}</span>
                )}
                <span className="text-sm text-amber">{w.year}</span>
              </div>
              <div className="text-sm text-muted">{w.detail}</div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
