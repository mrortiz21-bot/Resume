import { resume } from "@/data/resume";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 pb-16 pt-10 sm:pb-20 sm:pt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(251,191,36,0.14),_transparent_55%)]"
      />
      <div className="relative mx-auto max-w-5xl px-6">
        <p className="mb-4 text-sm font-medium text-amber-300/90">
          {resume.location}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          {resume.name}
        </h1>
        <p className="mt-4 max-w-2xl text-xl text-slate-300 sm:text-2xl">
          {resume.title}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          {resume.summary}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${resume.email}`}
            className="inline-flex items-center rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            Email me
          </a>
          {resume.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
