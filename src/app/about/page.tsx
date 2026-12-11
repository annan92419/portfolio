import type { Metadata } from "next";
import { about, pages, profile } from "@/content/site";
import { PageHeader } from "@/components/site/page-header";
import { Section } from "@/components/site/section";
import { Tags } from "@/components/site/tags";
import { RaceStrip } from "@/components/site/race-strip";
import { ReadingStrip } from "@/components/site/reading-strip";

export const metadata: Metadata = { title: pages.about.title };

const card = "rounded-xl border border-line p-[18px]";
const contactCard = `${card} flex flex-col gap-1 border-line-strong text-ink transition-colors hover:border-accent`;

const contacts = [
  {
    label: "University email",
    text: profile.emails.university,
    href: `mailto:${profile.emails.university}`,
  },
  {
    label: "Personal email",
    text: profile.emails.personal,
    href: `mailto:${profile.emails.personal}`,
  },
  {
    label: "Google Scholar",
    text: "scholar.google.com",
    href: profile.links.scholar,
  },
  {
    label: "GitHub",
    text: "github.com/annan92419",
    href: profile.links.github,
  },
  {
    label: "LinkedIn",
    text: "linkedin.com/in/jesse-annan97",
    href: profile.links.linkedin,
  },
  { label: "CV", text: "PDF", href: profile.links.cv },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title={pages.about.title} lede={pages.about.lede} />
      <Section title="Bio">
        <div className="flex max-w-[760px] flex-col gap-4">
          {about.bio.map((p) => (
            <p key={p} className="text-[17px] text-ink-2">
              {p}
            </p>
          ))}
        </div>
      </Section>
      <Section title="Education">
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {about.education.map((e) => (
            <li key={e.degree} className={card}>
              <div className="font-semibold text-ink">{e.degree}</div>
              <div className="text-sm text-muted">{e.school}</div>
              <div className="mt-1.5 text-sm text-amber">{e.detail}</div>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Skills">
        <div className="flex flex-col gap-3">
          {about.skills.map((g) => (
            <div key={g.group} className="flex flex-col gap-1.5">
              <span className="text-sm text-muted">{g.group}</span>
              <Tags items={g.items} />
            </div>
          ))}
        </div>
      </Section>
      <Section title="Beyond the lab">
        <div className="flex flex-col gap-6">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {about.beyond.map((b) => (
              <li key={b.title} className={`${card} flex flex-col gap-1`}>
                <div className="font-semibold text-ink">{b.title}</div>
                <div className="text-sm text-muted">{b.detail}</div>
              </li>
            ))}
            <li className={`${card} flex flex-col gap-1`}>
              <div className="font-semibold text-ink">Sports</div>
              <div className="text-sm text-muted">{about.teams}</div>
            </li>
          </ul>
          <div className="flex flex-col gap-2.5">
            <RaceStrip />
            <ReadingStrip />
          </div>
        </div>
      </Section>
      <Section title="Contact">
        <div className="flex flex-col gap-4">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((c) => {
              const external = c.href.startsWith("http");
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className={`${contactCard} h-full`}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <span className="font-semibold">{c.label}</span>
                    <span className="text-sm text-muted">{c.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="text-[15px] text-muted">{profile.internship}</p>
        </div>
      </Section>
    </>
  );
}
