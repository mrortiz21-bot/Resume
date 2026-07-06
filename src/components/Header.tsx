"use client";

import { useEffect, useState } from "react";
import { navItems, resume } from "@/data/resume";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-white/10 bg-[#0b0f14]/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="text-sm font-semibold tracking-wide text-white transition-opacity hover:opacity-80"
        >
          {resume.name}
        </a>
        <nav className="hidden items-center gap-6 sm:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-slate-300 transition-colors hover:text-amber-300"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={`mailto:${resume.email}`}
          className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-sm font-medium text-amber-200 transition hover:border-amber-300/50 hover:bg-amber-400/20"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
