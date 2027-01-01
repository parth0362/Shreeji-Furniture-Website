"use client";

import { useRef } from "react";
import { useAnimationRuntime } from "@/hooks/useAnimationRuntime";
import { Header } from "@/components/site/Header";
import { HeroSection } from "@/components/site/HeroSection";
import { HeritageSection } from "@/components/site/HeritageSection";
import { ServicesBento } from "@/components/site/ServicesBento";
import { TransformationTabs } from "@/components/site/TransformationTabs";
import { BeforeAfterSection } from "@/components/site/BeforeAfterSection";
import { PackagesSection } from "@/components/site/PackagesSection";
import { ProjectGallery } from "@/components/ProjectGallery";
import { ProcessAndFaq } from "@/components/site/ProcessAndFaq";
import { ContactSection } from "@/components/site/ContactSection";
import { FooterAndBar } from "@/components/site/FooterAndBar";
import { LuxuryCursor } from "@/components/site/LuxuryCursor";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { SafeReveal } from "@/components/SafeReveal";
import { videoConfig } from "./media-config";

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  useAnimationRuntime(heroRef);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <HeroSection heroRef={heroRef} />
        <HeritageSection />
        <ServicesBento />
        <TransformationTabs />
        <BeforeAfterSection />
        <PackagesSection />
        <ProjectGallery />

        {videoConfig.work && (
          <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
            <SafeReveal className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                Crafted in Ahmedabad
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-medium text-[#241C16]">
                See our work <em className="font-normal italic text-[#8F6D39]">come together.</em>
              </h2>
              <p className="mt-2 text-[15px] text-[#6B5E52]">
                From workshop craftsmanship to final on-site installation.
              </p>
            </SafeReveal>
            <SafeReveal className="mt-8 overflow-hidden rounded-[24px] border border-[#E3DBD0]">
              <VideoPlayer source={videoConfig.work} />
            </SafeReveal>
          </section>
        )}

        <ProcessAndFaq />
        <ContactSection />
      </main>

      <FooterAndBar />
      {/* Remove this one line anytime to restore the default OS cursor */}
      <LuxuryCursor />
    </>
  );
}
