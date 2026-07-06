import { DOMAIN_EXPERTISE, EDUCATION, EXPERIENCE } from "@/lib/data";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "./AnimatedSection";

function SectionHeading({ title }: { title: string }) {
  return (
    <>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 h-px w-16 bg-gradient-to-r from-teal-400 to-indigo-400" />
    </>
  );
}

export function WhyMeSection() {
  return (
    <AnimatedSection
      id="why-me"
      className="border-t border-white/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading title="Why Me?" />
          <p className="mt-8 text-lg leading-relaxed text-zinc-400">
            Seasoned healthcare executive with proven leadership on both the
            payer and provider side. Expertise spanning Post-Acute Care, Home
            and Community-Based Services, Long-Term Services & Supports, and
            Behavioral Health — with a broad scope approach to payor
            contracting across Commercial, Managed Medicaid, and Medicare
            Advantage markets.
          </p>
        </div>

        <StaggerContainer className="relative mt-16 space-y-0">
          <div
            className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-teal-400/50 via-indigo-400/30 to-transparent lg:left-[11px]"
            aria-hidden="true"
          />
          {EXPERIENCE.map((job) => (
            <StaggerItem key={`${job.period}-${job.title}`}>
              <div className="relative grid gap-4 pb-12 pl-8 lg:grid-cols-[200px_1fr] lg:gap-8 lg:pl-12 lg:pb-14">
                <div
                  className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-teal-400 bg-[#0a0a0b] lg:left-1 lg:h-4 lg:w-4"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-teal-400/90">
                    {job.period}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-white/15 hover:bg-white/[0.05]">
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {job.title}
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    {job.company} · {job.location}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                    {job.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-8 border-t border-white/5 pt-12">
          <h3 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            Education
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-5"
              >
                <p className="font-semibold text-zinc-200">{edu.degree}</p>
                <p className="mt-1 text-sm text-zinc-400">{edu.school}</p>
                <p className="mt-2 text-xs text-zinc-500">{edu.details}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h3 className="text-sm font-medium uppercase tracking-wider text-zinc-500">
            Domain Expertise
          </h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {DOMAIN_EXPERTISE.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-8 text-sm text-zinc-500">
            Current member of Medallion&apos;s Executive Customer Advisory Board
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
