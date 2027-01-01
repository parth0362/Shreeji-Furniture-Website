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
      className="relative mx-auto max-w-[1440px] px-3 pt-24 sm:px-6 sm:pt-28 lg:px-10"
      aria-label="Shreeji Furniture hero"
    >
      <div className="relative min-h-[600px] overflow-hidden rounded-[24px] bg-[#1E1712] text-[#FAF7F2] shadow-[0_30px_70px_-30px_rgba(36,28,22,0.5)] sm:min-h-[660px] lg:min-h-[700px] lg:rounded-[30px]">
        {videoConfig.hero ? (
          <VideoPlayer source={videoConfig.hero} background className="hero-photo absolute inset-0 h-full w-full" />
        ) : (
          <Photo
            file="feature-hero.webp"
            alt="Warm walnut Ahmedabad apartment living room with custom TV unit, cove lighting and modern furniture"
            className="hero-photo absolute -top-[6%] left-0 h-[112%] w-full object-cover object-[68%_center]"
            eager
            sizes="(max-width: 760px) 1500px, 100vw"
          />
        )}

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(24,18,13,0.92) 0%, rgba(24,18,13,0.68) 45%, rgba(24,18,13,0.18) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(20,15,11,0.82) 0%, rgba(20,15,11,0.12) 38%, rgba(20,15,11,0.22) 100%)",
          }}
        />

        <div className="relative z-10 flex min-h-[600px] flex-col justify-between p-7 sm:min-h-[660px] sm:p-12 lg:min-h-[700px] lg:p-16">
          <SafeReveal immediate className="my-auto max-w-2xl pt-4 pb-10">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-[#D9BE8F]/35 bg-[#241C16]/55 px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] text-[#E5CFA6] uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B08D57]" />
              Ranip, Ahmedabad · 22+ Years of Craft
            </p>

            <h1 className="mt-6 font-serif text-[clamp(2.85rem,6vw,5.25rem)] leading-[1.03] font-medium tracking-[-0.02em] text-[#FAF7F2]">
              From empty space
              <br />
              to your <em className="font-normal italic text-[#E7D4AF]">dream home.</em>
            </h1>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#E7DFD3] sm:text-[17px]">
              Complete furniture &amp; turnkey interior solutions for 2 BHK, 3 BHK &amp; 4 BHK homes
              — planned, crafted, and finished by one trusted team.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#contact"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#C49E65] px-7 py-3.5 text-[14px] font-semibold text-[#1C150F] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#D4B17C]"
              >
                <span>Get Free Estimate</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-[#FAF7F2]/40 bg-[#FAF7F2]/8 px-7 py-3.5 text-[14px] font-medium text-[#FAF7F2] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-[#FAF7F2]/18"
              >
                <span>Explore Projects</span>
              </a>
            </div>
          </SafeReveal>

          <div className="rounded-2xl border border-white/15 bg-[#1B140F]/55 px-5 py-4 backdrop-blur-xl sm:px-7">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 lg:flex lg:items-center lg:justify-between lg:gap-6">
              {TRUST_ITEMS.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-[12px] font-medium text-[#F1EAE0] sm:text-[13px]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#C8A46C]" aria-hidden="true" />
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
