"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Calendar, Phone, Plus } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import { SiteVisitDialog } from "@/components/site/SiteVisitDialog";
import { SafeReveal } from "@/components/SafeReveal";
import {
  FAQ_ITEMS,
  PHONE_DISPLAY,
  PHONE_RAW,
  PROCESS_PHASES,
  WHY_ITEMS,
  whatsappUrl,
} from "@/app/site-content";

export function ProcessAndFaq() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activePhase, setActivePhase] = useState(0);
  const [manualMode, setManualMode] = useState(false);
  const [visitOpen, setVisitOpen] = useState(false);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);
  const phaseRefs = useRef<Array<HTMLDivElement | null>>([]);
  const manualTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const animateLineToPhase = (index: number) => {
    const fill = lineFillRef.current;
    if (!fill) return;
    const targetScale = PROCESS_PHASES.length > 1 ? index / (PROCESS_PHASES.length - 1) : 1;
    // Slight minimum so Phase 01 dot still shows a subtle brass cap
    const scale = index === 0 ? 0.04 : targetScale;
    gsap.to(fill, {
      scaleY: scale,
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const selectPhase = (index: number, shouldScroll = false) => {
    setManualMode(true);
    setActivePhase(index);
    animateLineToPhase(index);

    if (manualTimerRef.current) clearTimeout(manualTimerRef.current);
    manualTimerRef.current = setTimeout(() => setManualMode(false), 1800);

    if (shouldScroll) {
      const target = phaseRefs.current[index];
      if (target) {
        const rect = target.getBoundingClientRect();
        const isFullyVisible = rect.top >= 100 && rect.bottom <= window.innerHeight - 40;
        if (!isFullyVisible) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  };

  useEffect(() => {
    const container = timelineRef.current;
    const fill = lineFillRef.current;
    if (!container || !fill) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      fill.style.transform = "scaleY(1)";
      return;
    }

    let ctx: ReturnType<typeof gsap.context> | undefined;
    try {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        // Only track scroll when user isn't actively clicking/picking a phase
        ScrollTrigger.create({
          trigger: container,
          start: "top 65%",
          end: "bottom 55%",
          onUpdate: (self) => {
            if (manualMode) return;
            const maxIdx = PROCESS_PHASES.length - 1;
            const idx = Math.min(maxIdx, Math.max(0, Math.round(self.progress * maxIdx)));
            setActivePhase(idx);
            const scale = idx === 0 ? Math.max(0.04, self.progress) : Math.min(1, self.progress);
            gsap.set(fill, { scaleY: scale });
          },
        });
      }, container);
    } catch {
      fill.style.transform = "scaleY(1)";
    }

    return () => {
      if (manualTimerRef.current) clearTimeout(manualTimerRef.current);
      ctx?.revert();
    };
  }, [manualMode]);

  return (
    <>
      <section id="process" className="border-t border-[#E3DBD0] bg-[#FAF7F2] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Rail — keeps section tight with zero dead space */}
            <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <SafeReveal>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                  How We Work
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2.15rem,3.6vw,3.15rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
                  From our first hello
                  <br />
                  to <em className="font-normal italic text-[#8F6D39]">your new home.</em>
                </h2>
                <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#6B5E52]">
                  Clear stages from first measurement to final key handover — one team managing
                  everything on schedule.
                </p>
              </SafeReveal>

              {/* Compact live phase tracker */}
              <div className="liquid-glass-light-scrolled mt-6 rounded-2xl border p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase">
                  <span className="text-[#8F6D39]">Current Stage</span>
                  <span className="text-[#241C16] tabular-nums">
                    {String(activePhase + 1).padStart(2, "0")} / 04
                  </span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {PROCESS_PHASES.map((group, idx) => {
                    const isLit = idx <= activePhase;
                    const isCurrent = idx === activePhase;
                    return (
                      <button
                        key={group.phase}
                        type="button"
                        aria-current={isCurrent ? "step" : undefined}
                        onClick={() => selectPhase(idx, true)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[12.5px] transition-all ${
                          isCurrent
                            ? "bg-[#241C16] font-medium text-[#FAF7F2] shadow-sm"
                            : isLit
                              ? "font-medium text-[#241C16] hover:bg-[#EFEAE1]"
                              : "text-[#7A6D5E] hover:bg-[#EFEAE1]"
                        }`}
                      >
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                            isCurrent
                              ? "bg-[#DEC08A] shadow-[0_0_8px_rgba(222,192,138,0.85)]"
                              : isLit
                                ? "bg-[#B08D57]"
                                : "bg-[#D5C9B6]"
                          }`}
                        />
                        <span className="truncate">{group.label}</span>
                        <span
                          className={`ml-auto text-[10px] font-semibold tabular-nums ${
                            isCurrent ? "text-[#DEC08A]" : "text-[#9A8B79]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setVisitOpen(true)}
                className="liquid-brass-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold text-[#1C150F] transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Schedule a Site Visit</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Right Column — full-width glowing brass timeline cards (zero empty halves!) */}
            <div ref={timelineRef} className="relative pl-10 sm:pl-12 lg:col-span-8">
              {/* Base hairline track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-5 bottom-5 left-[13px] w-[2px] bg-[#DFD6C8] sm:left-[15px]"
              />
              {/* Active scroll-drawn warm brass glow line */}
              <div
                ref={lineFillRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-5 bottom-5 left-[13px] w-[2px] origin-top sm:left-[15px]"
                style={{
                  transform: "scaleY(0)",
                  background:
                    "linear-gradient(180deg, #E2C692 0%, #C49E65 55%, #A67E42 100%)",
                  boxShadow: "0 0 14px rgba(196, 158, 101, 0.55)",
                }}
              />

              <div data-reveal-group className="space-y-5">
                {PROCESS_PHASES.map((group, idx) => {
                  const isLit = idx <= activePhase;
                  const isCurrent = idx === activePhase;
                  return (
                    <div
                      key={group.phase}
                      ref={(el) => {
                        phaseRefs.current[idx] = el;
                      }}
                      data-reveal-item
                      onMouseEnter={() => selectPhase(idx, false)}
                      onClick={() => selectPhase(idx, false)}
                      className="relative cursor-pointer scroll-mt-28"
                    >
                      {/* Glowing milestone dot */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-7 -left-[35px] z-10 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 transition-all duration-400 sm:-left-[41px] ${
                          isCurrent
                            ? "scale-110 border-[#FAF7F2] bg-gradient-to-br from-[#ECD6A6] to-[#B0874B] shadow-[0_0_0_6px_rgba(196,158,101,0.28),0_0_20px_rgba(196,158,101,0.75)]"
                            : isLit
                              ? "border-[#FAF7F2] bg-gradient-to-br from-[#E2C692] to-[#B0874B] shadow-[0_0_0_4px_rgba(196,158,101,0.16)]"
                              : "border-[#CBBDA9] bg-[#FAF7F2]"
                        }`}
                      />

                      <div
                        className={`rounded-[22px] border p-5 transition-all duration-400 sm:p-6 ${
                          isCurrent
                            ? "border-[#B89356] bg-white shadow-[0_24px_55px_-26px_rgba(36,28,22,0.34)]"
                            : isLit
                              ? "liquid-glass-light-scrolled border-[#D8C29C]"
                              : "liquid-glass-light-scrolled border-[#E3DBD0] opacity-85 hover:opacity-100"
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E3DBD0] pb-3.5">
                          <div className="flex items-baseline gap-3">
                            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#B08D57] uppercase">
                              {group.phase}
                            </span>
                            <h3 className="font-serif text-[25px] leading-tight font-medium text-[#241C16]">
                              {group.label}
                            </h3>
                          </div>
                          <span
                            className={`text-[11px] font-semibold tracking-[0.12em] tabular-nums transition-colors ${
                              isLit ? "text-[#9A7844]" : "text-[#AFA08D]"
                            }`}
                          >
                            Steps {group.steps[0].num}–{group.steps[group.steps.length - 1].num}
                          </span>
                        </div>

                        <div className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-6">
                          {group.steps.map((step) => (
                            <div key={step.num} className="flex gap-3">
                              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#241C16] text-[11px] font-semibold text-[#E5CFA6] tabular-nums">
                                {step.num}
                              </span>
                              <div>
                                <h4 className="text-[14.5px] font-semibold text-[#241C16]">
                                  {step.title}
                                </h4>
                                <p className="mt-1 text-[13px] leading-relaxed text-[#6B5E52]">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EFEAE1]/75 py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <SafeReveal className="lg:col-span-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                The Shreeji Difference
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
                Beautiful spaces.
                <br />
                <em className="font-normal italic text-[#8F6D39]">Dependable hands.</em>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#6B5E52]">
                Backed by 22+ years of practical experience in Ahmedabad homes, we focus on lasting
                quality and honest guidance.
              </p>
            </SafeReveal>

            <div data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
              {WHY_ITEMS.map((item) => (
                <div key={item.num} data-reveal-item className="h-full">
                  <div className="liquid-glass-light-scrolled flex h-full flex-col rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C4A574]">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B08D57] tabular-nums">
                      {item.num}
                    </span>
                    <h3 className="mt-3 text-[16px] font-semibold text-[#241C16]">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#6B5E52]">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Revamped 2-Column Editorial FAQ with Liquid Glass + Sticky Help Card */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-20 sm:py-24 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full opacity-30 blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(176,141,87,0.5) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Sticky Heading + Direct Walnut Glass Help Card */}
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <SafeReveal>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
                  Good to Know
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
                  Frequently asked
                  <br />
                  <em className="font-normal italic text-[#8F6D39]">questions.</em>
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#6B5E52]">
                  Clear answers on how we plan, price, and manage complete furniture and turnkey
                  interior work across Ahmedabad.
                </p>
              </SafeReveal>

              <div className="liquid-glass-walnut mt-8 rounded-[24px] border p-6 text-[#FAF7F2] sm:p-7">
                <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#DEC08A] uppercase">
                  Still have a question?
                </p>
                <h3 className="mt-2 font-serif text-[26px] leading-snug font-normal text-[#FAF7F2]">
                  Speak directly with our team.
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#DDD3C5]">
                  Share your flat layout or room requirements and we&apos;ll guide you honestly on
                  materials and starting budget.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={whatsappUrl("Hello Shreeji Furniture, I have a quick question about my home interior.")}
                    className="liquid-brass-btn inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold text-[#1C150F] transition-transform hover:-translate-y-0.5"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:+${PHONE_RAW}`}
                    className="liquid-glass-pill inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium text-[#FAF7F2] tabular-nums transition-transform hover:-translate-y-0.5"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#DEC08A]" aria-hidden="true" />
                    <span>{PHONE_DISPLAY}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Liquid-Glass Numbered Accordion Stack */}
            <div className="space-y-3.5 lg:col-span-7">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-[20px] border transition-all duration-300 ${
                      isOpen
                        ? "border-[#C4A574] bg-white shadow-[0_20px_48px_-28px_rgba(36,28,22,0.3)]"
                        : "liquid-glass-light-scrolled hover:border-[#C9B79C]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-5 sm:px-7 sm:py-6"
                    >
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                          isOpen
                            ? "bg-[#241C16] text-[#E5CFA6]"
                            : "bg-[#EFEAE1] text-[#8F6D39]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <span className="flex-1 font-serif text-[21px] leading-snug font-medium text-[#241C16] sm:text-[23px]">
                        {item.q}
                      </span>

                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-[#B08D57] bg-[#B08D57] text-[#1C150F]"
                            : "border-[#DED4C5] bg-[#FAF7F2] text-[#8F6D39]"
                        }`}
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${idx}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-[#EFEAE1] px-5 pt-4 pb-6 text-[14.5px] leading-[1.8] text-[#5C5044] sm:px-7 sm:pl-[82px]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <SiteVisitDialog open={visitOpen} onOpenChange={setVisitOpen} />
    </>
  );
}
