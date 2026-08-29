import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import WhyReflex from "@/components/WhyReflex";
import WhatReflexHelps from "@/components/WhatReflexHelps";
import HowItWorksTeaser from "@/components/HowItWorksTeaser";
import Demo from "@/components/Demo";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-sand-50 font-body text-ink">
      <NavBar />
      <Hero />
      <WhyReflex />
      <WhatReflexHelps />
      <HowItWorksTeaser />
      <Demo />
      <SiteFooter />
    </main>
  );
}
