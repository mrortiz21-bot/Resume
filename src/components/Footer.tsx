import { resume } from "@/data/resume";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {resume.name}</p>
        <p>Built with Next.js and deployed on Vercel</p>
      </div>
    </footer>
  );
}
