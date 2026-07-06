import { AnimatedSection } from "./AnimatedSection";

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

export function WhyNowSection() {
  return (
    <AnimatedSection
      id="why-now"
      className="border-t border-white/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="Why Now?" />
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-400">
            <p>
              Healthcare is entering its most consequential technology shift in
              decades. AI is moving from pilot projects to operational reality —
              but adoption is stalling where it matters most: inside payers,
              providers, and managed care organizations that run on legacy
              workflows, regulatory complexity, and thin margins.
            </p>
            <p>
              The gap isn&apos;t model capability. It&apos;s implementation
              trust. Organizations need guides who&apos;ve lived inside
              credentialing backlogs, revenue cycle operations, value-based
              contract negotiations, and multi-state network expansion — and who
              can connect that reality to what AI can actually change.
            </p>
            <p>
              Cursor sits at the intersection of how software gets built and how
              fast innovation can move. Healthcare needs that speed — with
              someone who knows which problems are worth solving and which
              workflows will resist every shortcut.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
