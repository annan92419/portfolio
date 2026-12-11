import Link from "next/link";
import {
  awards,
  homeFacts,
  homeProjectOrder,
  profile,
  projects,
  research,
  teaching,
} from "@/content/site";
import { ProjectCard } from "@/components/site/project-card";
import { Section } from "@/components/site/section";
import { StatRow } from "@/components/site/stat-row";
import { TrajectoryFigure } from "@/components/site/trajectory-figure";

const secondaryBtn =
  "rounded-lg border border-line-strong px-[22px] py-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent-hover";

export default function Home() {
  const featured = homeProjectOrder
    .map((slug) => projects.find((p) => p.slug === slug && p.featured))
    .filter((p): p is (typeof projects)[number] => Boolean(p));
  const courses = teaching.terms.filter((t) => t.kind === "cs");

  return (
    <>
      <section className="grid grid-cols-1 items-center gap-8 px-4 pb-8 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-14 md:px-16 md:pb-10 md:pt-16">
        <div className="flex flex-col gap-[22px]">
          <p className="text-[15px] text-muted">{profile.role}</p>
          <h1 className="font-display text-[38px] font-bold leading-[1.05] tracking-[-0.02em] text-ink md:text-[52px]">
            {profile.headline}
          </h1>
          <p className="max-w-[520px] text-[17px] text-ink-2">{profile.intro}</p>
          <div className="mt-1.5 flex flex-wrap gap-3">
            <Link
              href="/research"
              className="rounded-lg bg-accent px-[22px] py-[13px] font-semibold text-ground transition-colors hover:bg-accent-hover"
            >
              See the research
            </Link>
            <a href={profile.links.cv} className={secondaryBtn}>
              Download CV
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryBtn}
            >
              GitHub
            </a>
            <a
              href={profile.links.scholar}
              target="_blank"
              rel="noopener noreferrer"
              className={secondaryBtn}
            >
              Scholar
            </a>
          </div>
          <p className="text-sm text-muted">{profile.internship}</p>
        </div>
        <figure className="flex flex-col gap-2.5">
          <div className="aspect-[600/440] overflow-hidden rounded-2xl border border-line bg-surface md:aspect-auto md:h-[440px]">
            <TrajectoryFigure animated className="h-full w-full" />
          </div>
          <figcaption className="flex flex-wrap gap-x-[18px] gap-y-1 text-[13px] text-muted">
            <span>
              <span aria-hidden className="text-ink">●</span> 8 observed steps
            </span>
            <span>
              <span aria-hidden>
                <span className="text-accent">●</span>
                <span className="text-amber">●</span>
              </span>{" "}
              K = 20 sampled futures, 12 steps
            </span>
            <span>
              <span aria-hidden className="text-neighbour">●</span> neighbouring
              agents
            </span>
          </figcaption>
        </figure>
      </section>

      <StatRow stats={homeFacts} variant="strip" />

      <Section
        title="Active research"
        action={{ label: "See all", href: "/research" }}
      >
        <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-surface px-5 py-6 md:px-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-ink">
              {research.active.title}
            </h3>
            <span className="rounded-full border border-amber/40 px-3 py-[3px] text-[13px] text-amber">
              {research.active.status}
            </span>
          </div>
          <p className="text-ink-2">{research.active.approach}</p>
          <p className="text-sm text-muted">{research.active.summaryLine}</p>
        </div>
      </Section>

      <Section
        title="Selected projects"
        action={{ label: "See all", href: "/projects" }}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} compact />
          ))}
        </div>
      </Section>

      <section className="grid grid-cols-1 gap-6 px-4 py-8 md:grid-cols-[240px_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:px-16 md:py-11">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-[28px] font-bold leading-tight text-ink md:text-[32px]">
            Teaching &amp; honours
          </h2>
          <Link
            href="/teaching"
            className="text-[15px] font-medium text-accent transition-colors hover:text-accent-hover"
          >
            See all →
          </Link>
        </div>
        <div className="flex flex-col gap-1.5 text-[15px] text-ink-2">
          <div className="font-semibold text-ink">
            {teaching.role}
          </div>
          {courses.map((t) => (
            <div key={t.when}>
              {t.course} · {t.when}
            </div>
          ))}
          <div className="mt-1.5 text-sm text-muted">
            {teaching.homeNote}
          </div>
        </div>
        <ul className="flex flex-col gap-1.5 text-[15px] text-ink-2">
          {awards.map((a) => (
            <li key={a.title}>
              {a.href ? (
                  <a href={a.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent">
                    {a.title}
                  </a>
                ) : (
                  <span className="font-semibold text-ink">{a.title}</span>
                )},{" "}
              {a.detail} · {a.year}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
