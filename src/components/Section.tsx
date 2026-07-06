import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300/90">
        {title}
      </h2>
      {children}
    </section>
  );
}
