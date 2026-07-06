import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MemoSection } from "@/components/MemoSection";
import { QuoteSection } from "@/components/QuoteSection";
import { WhatIBringSection } from "@/components/WhatIBringSection";
import { WhyMeSection } from "@/components/WhyMeSection";
import { WhyNowSection } from "@/components/WhyNowSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyNowSection />
        <WhyMeSection />
        <WhatIBringSection />
        <MemoSection />
        <QuoteSection />
      </main>
      <Footer />
    </>
  );
}
