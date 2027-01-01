"use client";

import type { RefObject } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { ResponsiveImage as Photo } from "@/components/media/ResponsiveImage";
import { VideoPlayer } from "@/components/media/VideoPlayer";
import { SafeReveal } from "@/components/SafeReveal";
import { videoConfig } from "@/app/media-config";
import { TRUST_ITEMS } from "@/app/site-content";

export function HeroSection({ heroRef }: { heroRef: RefObject<HTMLElement | null> }) {
  return (
    <section
      ref={heroRef}
      className="mx-auto max-w-[1720px] px-3 pt-3 sm:px-5 sm:pt-4 lg:px-6"
      aria-label="Shreeji Furniture hero"
    >
      <div className="relative min-h-[650px] overflow-hidden rounded-[22px] bg-[#1E1712] text-[#FAF7F2] shadow-[0_32px_75px_-30px_rgba(36,28,22,0.5)] sm:min-h-[730px] lg:min-h-[840px] lg:rounded-[28px]">
        {videoConfig.hero ? (
          <VideoPlayer source={videoConfig.hero} background className="hero-photo absolute inset-0 h-full w-full" />
        ) : (
          <Photo
            file="feature-hero.webp"
            alt="Luxury modern Ahmedabad living room featuring backlit fluted walnut TV wall, dark marble panels with brass inlay, and terracotta bouclé armchair"
            className="hero-photo absolute top-0 left-0 h-[104%] w-full object-cover object-[66%_72%]"
            eager
            sizes="(max-width: 760px) 1500px, 100vw"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(92deg, rgba(20,15,11,0.9) 0%, rgba(20,15,11,0.6) 38%, rgba(20,15,11,0.08) 72%, rgba(20,15,11,0.02) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(16,12,9,0.66) 0%, rgba(16,12,9,0.0) 34%, rgba(16,12,9,0.26) 100%)",
          }}
        />

        <div className="relative z-10 flex min-h-[650px] flex-col justify-between px-6 pt-24 pb-6 sm:min-h-[730px] sm:px-10 sm:pt-28 sm:pb-7 lg:min-h-[840px] lg:px-16 lg:pt-32 lg:pb-8">
          <SafeReveal immediate className="my-auto max-w-[660px] pt-4 pb-12 lg:pb-20">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#E5CFA6] uppercase">
              Ranip, Ahmedabad · 22+ Years of Craft
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.9rem,5.6vw,5.25rem)] leading-[1.03] font-normal tracking-[-0.02em] text-[#FAF7F2]">
              From empty space to
              <br />
              your <em className="font-normal italic text-[#E7D0A4]">dream home.</em>
            </h1>

            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.72] text-[#E8DFD2] sm:text-[16.5px]">
              Complete furniture &amp; turnkey interior solutions for 2, 3 &amp; 4 BHK homes —
              designed, crafted, and handed over by one trusted team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="liquid-brass-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[13.5px] font-semibold text-[#1C150F] transition-all hover:-translate-y-0.5"
              >
                <span>Get Free Estimate</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className="liquid-glass-pill inline-flex min-h-[48px] items-center justify-center rounded-full border px-7 py-3 text-[13.5px] font-medium text-[#FAF7F2] transition-all hover:-translate-y-0.5"
              >
                Explore Projects
              </a>
            </div>
          </SafeReveal>

          {/* Compact centered liquid-glass trust capsule with vertical brass separators */}
          <div className="liquid-glass-dark mx-auto w-fit max-w-full rounded-full border px-5 py-2.5 sm:px-7">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11px] font-medium tracking-[0.02em] text-[#F4ECE0] sm:flex-nowrap sm:gap-x-0 sm:text-[12px]">
              {TRUST_ITEMS.map((item, idx) => (
                <span key={item} className="inline-flex items-center whitespace-nowrap">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="mx-3.5 hidden h-3 w-[1px] bg-[#E5CFA6]/45 sm:inline-block lg:mx-4"
                    />
                  )}
                  <Check className="mr-1.5 h-3.5 w-3.5 shrink-0 text-[#DEC08A]" aria-hidden="true" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
