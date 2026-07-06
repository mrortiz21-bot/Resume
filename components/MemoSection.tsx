import { MEMO_BULLETS } from "@/lib/data";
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

export function MemoSection() {
  return (
    <AnimatedSection
      id="memo"
      className="border-t border-white/5 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionHeading title="Why Mark Should Talk To Me" />
        </div>
        <article className="memo-surface mx-auto mt-16 max-w-3xl rounded-2xl border border-amber-100/10 bg-[#141210]/80 p-8 backdrop-blur-sm sm:p-12">
          <dl className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            <div className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 sm:gap-x-10">
              <dt>TO:</dt>
              <dd className="text-zinc-300">Mark</dd>
              <dt>FROM:</dt>
              <dd className="text-zinc-300">Matt Ortiz, MBA</dd>
              <dt>RE:</dt>
              <dd className="text-zinc-300">Healthcare Operator — Cursor</dd>
              <dt>DATE:</dt>
              <dd className="text-zinc-300">July 2026</dd>
            </div>
          </dl>
          <div className="memo-body mt-10 space-y-6 text-base leading-[1.85] text-zinc-300">
            <p>Mark,</p>
            <p>
              Cursor has built something rare: developer tooling that engineers
              actually love. The next frontier isn&apos;t just better code —
              it&apos;s better code applied to industries that have resisted
              transformation for decades.
            </p>
            <p>
              Healthcare is that industry. And it won&apos;t be cracked by hiring
              more sellers or more engineers who&apos;ve never negotiated a
              value-based contract, managed a credentialing backlog, or reported
              payor mix impact to a PE board.
            </p>
            <p>
              I&apos;ve spent thirteen years on both sides of the
              payer-provider divide:
            </p>
            <ul className="space-y-4 pl-0">
              {MEMO_BULLETS.map((item) => (
                <li key={item.label} className="list-none">
                  <span className="font-medium text-zinc-200">
                    {item.label}:
                  </span>{" "}
                  {item.text}
                </li>
              ))}
            </ul>
            <p>
              I know where implementation stalls — in the workflows between
              &quot;AI can do this&quot; and &quot;we&apos;re live in
              production.&quot; Credentialing. Revenue cycle. Contract
              red-lines. Payor audit risk. These are the unglamorous
              bottlenecks where healthcare AI wins or dies.
            </p>
            <p>
              What I&apos;d bring to Cursor isn&apos;t a pitch deck. It&apos;s
              market clarity grounded in operations, product intuition from years
              inside the workflows your customers run, and relationships that
              shorten the distance between innovation and signed contracts.
            </p>
            <p>
              I&apos;d welcome 30 minutes to explore whether that fits what
              you&apos;re building.
            </p>
            <div className="pt-4">
              <p>Respectfully,</p>
              <p className="mt-4 font-medium text-zinc-100">Matt Ortiz, MBA</p>
              <p className="text-sm text-zinc-400">
                Healthcare Strategy & Managed Care Executive
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                mrortiz21@gmail.com · (931) 319-5749
              </p>
            </div>
          </div>
        </article>
      </div>
    </AnimatedSection>
  );
}
