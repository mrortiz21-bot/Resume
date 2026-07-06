import { resume } from "@/data/resume";
import { Section } from "./Section";

export function EducationList() {
  return (
    <Section id="education" title="Education">
      <div className="space-y-4">
        {resume.education.map((item) => (
          <article
            key={`${item.school}-${item.period}`}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">
                  {item.degree}
                </h3>
                <p className="text-amber-200/90">{item.school}</p>
              </div>
              <p className="text-sm text-slate-400">{item.period}</p>
            </div>
            {item.details ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.details}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
