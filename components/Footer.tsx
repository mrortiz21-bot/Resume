import { LINKEDIN_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-zinc-500 sm:flex-row lg:px-8">
        <p>© 2026 Matt Ortiz</p>
        <div className="flex items-center gap-6">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-300"
          >
            LinkedIn
          </a>
          <a
            href="mailto:mrortiz21@gmail.com"
            className="transition-colors hover:text-zinc-300"
          >
            mrortiz21@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
