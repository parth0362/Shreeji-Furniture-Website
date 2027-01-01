"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResponsiveImage as Photo } from "@/components/media/ResponsiveImage";
import { SafeReveal } from "@/components/SafeReveal";
import { STORY_CHAPTERS } from "@/app/site-content";

/**
 * Cinema-smooth 10-stage Transformation Sequence styled in Warm Walnut & Atelier Luxury.
 * - Persistent layered image stack: outgoing photo remains visible underneath
 *   while incoming photo crossfades smoothly (750ms) with subtle scale settle.
 * - Zero unmount flicker, zero skeleton flash between stages.
 * - Preloads neighboring stages inside the click handler (zero cascading effect renders).
 */
export function TransformationTabs() {
  const [stage, setStage] = useState(0);
  const [loadedStages, setLoadedStages] = useState<Set<number>>(() => new Set([0, 1, 2]));
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasInteractedRef = useRef(false);
  const total = STORY_CHAPTERS.length;
  const active = STORY_CHAPTERS[stage];

  // Auto-center the active stage pill inside the mobile horizontal strip only
  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (isDesktop) return;
    const container = tabListRef.current;
    const btn = tabRefs.current[stage];
    if (!container || !btn) return;
    const frame = requestAnimationFrame(() => {
      const targetLeft = btn.offsetLeft - (container.clientWidth - btn.offsetWidth) / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [stage]);

  const go = (nextIndex: number) => {
    hasInteractedRef.current = true;
    const normalized = (nextIndex + total) % total;
    setStage(normalized);
    setLoadedStages((prev) => {
      const next = new Set(prev);
      const neighbors = [
        (normalized - 1 + total) % total,
        normalized,
        (normalized + 1) % total,
        (normalized + 2) % total,
      ];
      let changed = false;
      neighbors.forEach((idx) => {
        if (!next.has(idx)) {
          next.add(idx);
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(stage + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(stage - 1);
    }
  };

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="bg-[#241C16] py-20 text-[#FAF7F2] focus-visible:outline-none sm:py-24 lg:py-28"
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
            <span aria-live="polite" className="text-[13px] font-medium text-[#D6CBB8]">
              {String(stage + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => go(stage - 1)}
              aria-label="Previous stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF7F2] transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(stage + 1)}
              aria-label="Next stage"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#FAF7F2] transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Persistent layered crossfade stack */}
        <div
          onTouchStart={(e) => {
            touchRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchRef.current) return;
            const dx = e.changedTouches[0].clientX - touchRef.current.x;
            const dy = e.changedTouches[0].clientY - touchRef.current.y;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              go(dx < 0 ? stage + 1 : stage - 1);
            }
            touchRef.current = null;
          }}
          className="relative mt-8 overflow-hidden rounded-[24px] border border-white/12 bg-[#1A140F] shadow-2xl touch-pan-y"
        >
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/8.2]">
            {STORY_CHAPTERS.map((chapter, index) => {
              if (!loadedStages.has(index)) return null;
              const isActive = index === stage;
              return (
                <div
                  key={chapter.title}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-[750ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isActive
                      ? "z-[2] scale-100 opacity-100"
                      : "pointer-events-none z-[1] scale-[1.035] opacity-0"
                  }`}
                >
                  <Photo
                    file={`story-${String(index + 1).padStart(2, "0")}.webp`}
                    alt={`${chapter.title} — Ahmedabad home interior stage`}
                    className="h-full w-full object-cover"
                    eager={index === 0}
                    sizes="(max-width: 760px) 94vw, 88vw"
                  />
                </div>
              );
            })}

            <div
              className="pointer-events-none absolute inset-0 z-[3]"
              style={{
                background:
                  "linear-gradient(0deg, rgba(16,12,9,0.92) 0%, rgba(16,12,9,0.52) 38%, rgba(16,12,9,0.08) 65%, rgba(16,12,9,0.22) 100%)",
              }}
            />

            <span className="pointer-events-none absolute top-4 right-4 z-[4] rounded-full border border-white/20 bg-[#1A140F]/65 px-3 py-1 text-[10px] font-medium tracking-[0.14em] text-[#E5CFA6] uppercase backdrop-blur-md tabular-nums sm:top-6 sm:right-6">
              Stage {String(stage + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
            </span>

            <div
              key={stage}
              className="absolute right-5 bottom-5 left-5 z-[4] flex items-end gap-4 transition-all duration-500 sm:right-8 sm:bottom-8 sm:left-8 sm:gap-6"
            >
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
              className="h-full bg-[#C49E65] transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              style={{ width: `${((stage + 1) / total) * 100}%` }}
            />
          </div>
        </div>

        <div
          ref={tabListRef}
          className="no-scrollbar relative mt-5 flex items-center gap-1.5 overflow-x-auto scroll-smooth py-1 lg:grid lg:grid-cols-5 lg:gap-2.5 lg:overflow-visible lg:py-0"
          role="tablist"
          aria-label="Home transformation stages"
        >
          {STORY_CHAPTERS.map((chapter, index) => {
            const isSelected = index === stage;
            const distance = Math.abs(index - stage);
            const isNeighbor = distance === 1;
            const isPast = index < stage;

            return (
              <button
                key={chapter.title}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${String(index + 1).padStart(2, "0")} ${chapter.title}`}
                onClick={() => go(index)}
                className={`flex shrink-0 items-center gap-1.5 rounded-xl border transition-all duration-300 ease-out motion-reduce:transition-none lg:gap-2.5 lg:px-3.5 lg:py-2.5 lg:opacity-100 ${
                  isSelected
                    ? "border-[#C49E65] bg-[#C49E65] px-4 py-2.5 text-[#1C150F] opacity-100 shadow-[0_8px_22px_-8px_rgba(196,158,101,0.65)]"
                    : isNeighbor
                      ? `px-2.5 py-1.5 opacity-80 ${
                          isPast
                            ? "border-[#C49E65]/35 bg-[#C49E65]/12 text-[#E5CFA6]"
                            : "border-white/18 bg-white/8 text-[#DED5C8]"
                        } lg:border-white/12 lg:bg-white/5 lg:text-[#D8CEC0]`
                      : `px-2 py-1 opacity-55 ${
                          isPast
                            ? "border-[#C49E65]/25 bg-[#C49E65]/8 text-[#D8C5A2]"
                            : "border-white/10 bg-white/5 text-[#BCAE9E]"
                        } hover:opacity-85 lg:border-white/12 lg:bg-white/5 lg:text-[#D8CEC0]`
                }`}
              >
                <span
                  className={`font-semibold tabular-nums transition-all duration-300 ${
                    isSelected
                      ? "text-[11.5px] text-[#1C150F]"
                      : isNeighbor
                        ? "text-[10px] text-[#DEC08A] lg:text-[10.5px]"
                        : "text-[9px] text-[#C49E65]/80 lg:text-[10.5px]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={`whitespace-nowrap transition-all duration-300 ${
                    isSelected
                      ? "text-[13px] font-semibold"
                      : isNeighbor
                        ? "text-[11px] font-medium lg:text-[12.5px]"
                        : "text-[10px] font-normal lg:text-[12.5px] lg:font-medium"
                  }`}
                >
                  <span className="lg:hidden">{chapter.short}</span>
                  <span className="hidden lg:inline">{chapter.title}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
