import { VALUE_CARDS } from "@/lib/data";
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from "./AnimatedSection";

function ValueIcon({ type }: { type: "chart" | "workflow" | "network" }) {
  if (type === "chart") {
    return (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 17l4-4 4 4 8-10 4 4"
      />
    );
  }
  if (type === "workflow") {
    return (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h10M4 18h6M16 12l4 4m0-4l-4 4"
      />
    );
  }
  return (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 4a2 2 0 100 4 2 2 0 000-4zM6 20a2 2 0 100-4 2 2 0 000 4zM18 20a2 2 0 100-4 2 2 0 000 4zM8.5 17.5l3-7.5M15.5 17.5l-3-7.5"
    />
  );
}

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

export function WhatIBringSection() {
  return (
    <AnimatedSection
      id="what-i-bring"
      className="border-t border-white/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading title="What I Bring To Cursor" />
        </div>
        <StaggerContainer className="mt-16 grid gap-6 lg:grid-cols-3">
          {VALUE_CARDS.map((card) => (
            <StaggerItem key={card.title}>
              <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-300 hover:border-teal-400/30 hover:bg-white/[0.05] hover:shadow-[0_0_40px_rgba(45,212,191,0.08)]">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10">
                  <svg
                    className="h-5 w-5 text-teal-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  >
                    <ValueIcon type={card.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {card.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </AnimatedSection>
  );
}
