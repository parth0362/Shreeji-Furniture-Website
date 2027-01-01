"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SafeReveal } from "@/components/SafeReveal";
import { SkeletonImage } from "@/components/site/SkeletonImage";
import { STORY_CHAPTERS } from "@/app/site-content";

export function TransformationTabs() {
  const [stage, setStage] = useState(0);
  const total = STORY_CHAPTERS.length;
  const active = STORY_CHAPTERS[stage];

  const prev = () => setStage((s) => (s - 1 + total) % total);
  const next = () => setStage((s) => (s + 1) % total);

  return (
    <section
      className="bg-[#241C16] py-20 text-[#FAF7F2] sm:py-24 lg:py-28"
      aria-label="From empty home to completed home"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SafeReveal>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4B17C] uppercase">
              The Complete Journey
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#FAF7F2]">
              One contractor.{" "}
              <em className="font-normal italic text-[#E5CFA6]">Every stage covered.</em>
            </h2>
          </SafeReveal>

          <div className="flex items-center gap-3">
            <span className="text-[13px] font-medium text-[#D6CBB8]">
              {String(stage + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF7F2] transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF7F2] transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative mt-8 overflow-hidden rounded-[24px] border border-white/12 bg-[#1A140F] shadow-2xl">
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/8.2]">
            <SkeletonImage
              key={`stage-${stage}`}
              file={`story-${String(stage + 1).padStart(2, "0")}.webp`}
              alt={`${active.title} — illustrative stage of an Ahmedabad home interior`}
              className="h-full w-full object-cover"
              sizes="(max-width: 760px) 94vw, 88vw"
            />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(20,15,11,0.88) 0%, rgba(20,15,11,0.12) 48%, rgba(20,15,11,0.2) 100%)",
              }}
            />

            <span className="absolute top-4 right-4 z-10 rounded-full border border-white/20 bg-[#1A140F]/65 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#E5CFA6] uppercase backdrop-blur-md sm:top-6 sm:right-6">
              Illustrative Stage
            </span>

            <div className="absolute right-5 bottom-5 left-5 z-10 flex items-end gap-4 sm:right-8 sm:bottom-8 sm:left-8 sm:gap-6">
              <span className="font-serif text-[44px] leading-none font-normal text-[#E5CFA6] sm:text-[64px]">
                {String(stage + 1).padStart(2, "0")}
              </span>
              <div className="pb-1">
                <h3 className="font-serif text-[26px] leading-tight font-medium text-[#FAF7F2] sm:text-[36px]">
                  {active.title}
                </h3>
                <p className="mt-1 text-[13.5px] text-[#E3DACB] sm:text-[15px]">{active.copy}</p>
              </div>
            </div>
          </div>

          <div className="h-1 w-full bg-white/10">
            <div
              className="h-full bg-[#C49E65] transition-all duration-300"
              style={{ width: `${((stage + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        <div
          className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-5 lg:gap-2.5"
          role="tablist"
          aria-label="Home transformation stages"
        >
          {STORY_CHAPTERS.map((chapter, index) => {
            const isSelected = index === stage;
            return (
              <button
                key={chapter.title}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setStage(index)}
                className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] font-medium transition-all ${
                  isSelected
                    ? "border-[#C49E65] bg-[#C49E65] text-[#1C150F]"
                    : "border-white/12 bg-white/5 text-[#D8CEC0] hover:border-white/30 hover:bg-white/10"
                }`}
              >
                <span
                  className={`text-[10.5px] font-semibold ${
                    isSelected ? "text-[#1C150F]/80" : "text-[#C49E65]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap">{chapter.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
