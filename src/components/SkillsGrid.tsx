import { resume } from "@/data/resume";
import { Section } from "./Section";

export function SkillsGrid() {
  return (
    <Section id="skills" title="Skills">
      <div className="flex flex-wrap gap-2">
        {resume.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </Section>
  );
}
