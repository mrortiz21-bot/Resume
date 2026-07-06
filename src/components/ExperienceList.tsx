import { resume } from "@/data/resume";
import { Section } from "./Section";

export function ExperienceList() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-8">
        {resume.experience.map((job) => (
          <article
            key={`${job.company}-${job.period}`}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-amber-300/20"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">{job.role}</h3>
                <p className="text-amber-200/90">{job.company}</p>
              </div>
              <div className="text-sm text-slate-400">
                <p>{job.period}</p>
                {job.location ? <p>{job.location}</p> : null}
              </div>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
              {job.highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
