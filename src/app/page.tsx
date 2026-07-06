import { Contact } from "@/components/Contact";
import { EducationList } from "@/components/EducationList";
import { ExperienceList } from "@/components/ExperienceList";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SkillsGrid } from "@/components/SkillsGrid";
import { resume } from "@/data/resume";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <main className="mx-auto max-w-5xl space-y-16 px-6 py-16">
        <Section id="about" title="About">
          <p className="max-w-3xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {resume.summary}
          </p>
        </Section>
        <ExperienceList />
        <SkillsGrid />
        <EducationList />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
