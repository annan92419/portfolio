import Link from "next/link";
import { profile } from "@/content/site";

export function Footer() {
  const link = "text-muted transition-colors hover:text-ink";
  return (
    <footer className="border-t border-line">
      <div className="mx-auto w-full max-w-[1312px] flex flex-col gap-4 px-4 py-8 text-[15px] text-muted md:flex-row md:flex-wrap md:justify-between md:gap-6 md:px-16">
      <span>
        {profile.emails.university} · {profile.emails.personal} ·{" "}
        {profile.location}
      </span>
      <span className="flex flex-wrap gap-5">
        <a href={profile.links.github} className={link} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a href={profile.links.scholar} className={link} target="_blank" rel="noopener noreferrer">
          Google Scholar
        </a>
        <a href={profile.links.linkedin} className={link} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
      </span>
      <Link href="/about" className={link}>
        Beyond the lab: running, badminton, swimming, reading
      </Link>
      </div>
    </footer>
  );
}
