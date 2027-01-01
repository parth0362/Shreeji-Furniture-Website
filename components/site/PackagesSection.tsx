"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { ResponsiveImage as Photo } from "@/components/media/ResponsiveImage";
import { SafeReveal } from "@/components/SafeReveal";
import { PACKAGES, estimateUrl } from "@/app/site-content";

export function PackagesSection() {
  return (
    <section id="packages" className="relative overflow-hidden bg-[#EFEAE1]/85 py-20 sm:py-24 lg:py-28">
      {/* Soft subtle ambient brass glow behind packages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background: "radial-gradient(circle, rgba(196,158,101,0.45) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SafeReveal className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Transparent Starting Ranges
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
            Complete home <em className="font-normal italic text-[#8F6D39]">packages.</em>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#6B5E52]">
            Clear starting ranges for full furniture &amp; turnkey interior execution, tailored to
            your floor plan and material preferences.
          </p>
        </SafeReveal>

        <div data-reveal-group className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((pkg) => (
            <div key={pkg.name} data-reveal-item className="h-full">
              <article
                className={`relative flex h-full flex-col overflow-hidden rounded-[24px] transition-all duration-300 hover:-translate-y-1.5 ${
                  pkg.featured
                    ? "border-2 border-[#241C16] bg-[#FAF7F2] shadow-[0_32px_70px_-28px_rgba(36,28,22,0.42)]"
                    : "liquid-glass-light-scrolled border hover:border-[#C4A574]"
                }`}
              >
                <div className="relative h-56 overflow-hidden sm:h-60">
                  <Photo
                    file={pkg.image}
                    alt={`${pkg.name} Ahmedabad apartment interior design inspiration`}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 92vw, 30vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(20,15,11,0.08) 0%, rgba(20,15,11,0.65) 100%)",
                    }}
                  />
                  {pkg.badge && (
                    <span className="liquid-brass-btn absolute top-4 right-4 rounded-full px-3.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#1C150F] uppercase">
                      {pkg.badge}
                    </span>
                  )}
                  <span className="absolute bottom-4 left-6 font-serif text-[32px] font-medium text-[#FAF7F2]">
                    {pkg.name}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[10.5px] font-semibold tracking-[0.18em] text-[#9A7844] uppercase">
                    Typical Starting Range
                  </p>
                  <div className="mt-1.5 font-serif text-[42px] leading-none font-medium tracking-[-0.02em] text-[#241C16] tabular-nums">
                    ₹{pkg.range}{" "}
                    <span className="font-sans text-[15px] font-medium text-[#6B5E52]">Lakhs</span>
                  </div>

                  <h3 className="mt-4 text-[16px] font-semibold text-[#241C16]">{pkg.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#6B5E52]">
                    {pkg.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E3DBD0] pt-5">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-[13px] font-medium text-[#3B3129]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    <a
                      href={estimateUrl(pkg.name)}
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-all ${
                        pkg.featured
                          ? "liquid-brass-btn text-[#1C150F]"
                          : "border border-[#241C16]/30 bg-white/80 text-[#241C16] hover:border-[#241C16] hover:bg-[#241C16] hover:text-[#FAF7F2]"
                      }`}
                    >
                      <span>Get {pkg.name} Estimate</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-[12.5px] leading-relaxed text-[#6B5E52]">
          Final pricing depends on home size, layout, chosen materials, finishes, and customization
          scope. Detailed inclusions are confirmed in your written quotation.
        </p>
      </div>
    </section>
  );
}
