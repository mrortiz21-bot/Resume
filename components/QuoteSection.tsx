import { CTAButton } from "./CTAButton";
import { AnimatedSection } from "./AnimatedSection";

export function QuoteSection() {
  return (
    <AnimatedSection className="border-t border-white/5 py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <blockquote className="quote-serif text-2xl leading-relaxed text-zinc-200 sm:text-3xl lg:text-4xl lg:leading-snug">
          &ldquo;Healthcare doesn&apos;t need more AI. It needs people who
          understand how to implement it.&rdquo;
        </blockquote>
        <div className="mt-12 space-y-1">
          <p className="text-lg font-semibold text-zinc-100">Matt Ortiz</p>
          <p className="text-sm text-teal-400/80">MBA</p>
          <p className="text-sm text-zinc-500">
            Healthcare Strategy & Managed Care Executive
          </p>
        </div>
        <div className="mt-10">
          <CTAButton variant="secondary" />
        </div>
      </div>
    </AnimatedSection>
  );
}
