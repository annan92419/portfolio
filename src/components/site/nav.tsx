"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navLinks, profile } from "@/content/site";
import { isActive } from "@/lib/nav";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `border-b-2 py-1 transition-colors ${
      isActive(pathname, href)
        ? "border-accent text-ink"
        : "border-transparent text-ink-2 hover:text-ink"
    }`;

  return (
    <nav
      aria-label="Main"
      className="sticky top-0 z-50 border-b border-line bg-ground"
    >
      <div className="mx-auto w-full max-w-[1312px] flex items-center justify-between px-4 py-4 md:px-16 md:py-5">
        <Link
          href="/"
          className="font-display text-[19px] font-bold text-accent transition-colors hover:text-accent-hover"
        >
          {profile.name}
        </Link>

        <div className="hidden items-center gap-8 text-[15px] md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={linkClass(l.href)}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.links.cv}
            className="rounded-lg bg-accent px-[18px] py-2.5 font-semibold text-ground transition-colors hover:bg-accent-hover"
          >
            CV (PDF)
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="rounded-lg border border-line-strong px-3 py-2 text-sm text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="flex flex-col gap-4 border-t border-line px-4 py-4 text-[15px] md:hidden"
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`self-start ${linkClass(l.href)}`}
              onClick={() => setOpen(false)}
              aria-current={isActive(pathname, l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.links.cv}
            onClick={() => setOpen(false)}
            className="self-start rounded-lg bg-accent px-[18px] py-2.5 font-semibold text-ground"
          >
            CV (PDF)
          </a>
        </div>
      )}
    </nav>
  );
}
