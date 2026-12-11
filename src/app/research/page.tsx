import type { Metadata } from "next";
import { pages, profile, publications, research } from "@/content/site";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";
import { Tags } from "@/components/site/tags";
import { TrajectoryFigure } from "@/components/site/trajectory-figure";

export const metadata: Metadata = { title: pages.research.title };

export default function ResearchPage() {
  const a = research.active;
  const parts = [
    ["Problem", a.problem],
    ["Approach", a.approach],
    ["Evaluation", a.evaluation],
    ["Applications", a.applications],
  ];
  return (
    <>
      <PageHeader title={pages.research.title} lede={pages.research.lede} />
      <Section title="Active">
        <article className="flex flex-col gap-4 rounded-[14px] border border-line bg-surface p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-[22px] font-bold text-ink">
              {a.title}
            </h3>
            <span className="rounded-full border border-amber/40 px-3 py-[3px] text-[13px] text-amber">
              {a.status}
            </span>
          </div>
          <div className="grid grid-cols-1 items-start gap-7 md:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col gap-3 text-ink-2">
              {parts.map(([k, v]) => (
                <p key={k}>
                  <strong className="font-semibold text-ink">{k}.</strong> {v}
                </p>
              ))}
            </div>
            <TrajectoryFigure
              animated={false}
              className="h-[300px] w-full rounded-xl border border-line bg-ground"
            />
          </div>
          <StatRow stats={a.figures} variant="ruled" />
          <p className="text-sm text-muted">{a.note}</p>
          <Tags items={a.tags} />
        </article>
      </Section>
      <Section title="Publications">
        {publications.length > 0 ? (
          <ul className="flex flex-col gap-4">
            {publications.map((p) => (
              <li key={p.title} className="flex flex-col gap-1">
                <span className="font-semibold text-ink">{p.title}</span>
                <span className="text-sm text-ink-2">{p.authors}</span>
                <span className="text-sm text-muted">
                  {p.venue}, {p.year}
                </span>
                {p.links.length > 0 && (
                  <span className="flex gap-4 text-sm">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-accent transition-colors hover:text-accent-hover"
                      >
                        {l.label}
                      </a>
                    ))}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-[14px] border border-dashed border-line-strong p-[22px] text-muted">
            Papers, preprints and talks will be listed here in standard citation
            form, each with PDF, code and BibTeX links.{" "}
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition-colors hover:text-accent-hover"
            >
              Google Scholar profile
            </a>
          </div>
        )}
      </Section>
      <Section title="Interests">
        <div className="flex flex-col gap-[14px]">
          <div className="flex flex-col gap-1.5">
            <div className="text-sm text-muted">Working on</div>
            <Tags items={research.workingOn} />
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="text-sm text-muted">Building toward</div>
            <Tags items={research.buildingToward} />
          </div>
          <p className="max-w-[760px] text-[15px] text-muted">
            {research.thread}
          </p>
        </div>
      </Section>
    </>
  );
}
