import { resume } from "@/data/resume";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="rounded-2xl border border-amber-300/20 bg-gradient-to-br from-amber-400/10 to-transparent p-8">
        <p className="max-w-xl text-base leading-relaxed text-slate-300">
          Interested in working together? Reach out — I&apos;d love to hear from
          you.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`mailto:${resume.email}`}
            className="inline-flex items-center rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-300"
          >
            {resume.email}
          </a>
          {resume.phone ? (
            <a
              href={`tel:${resume.phone}`}
              className="inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-amber-300/40 hover:text-amber-200"
            >
              {resume.phone}
            </a>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
