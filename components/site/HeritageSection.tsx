"use client";

import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ResponsiveImage as Photo } from "@/components/media/ResponsiveImage";
import { SafeReveal } from "@/components/SafeReveal";

export function HeritageSection() {
  return (
    <section id="about" className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10 lg:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <SafeReveal className="lg:col-span-6">
          <div className="relative">
            <div className="overflow-hidden rounded-[24px] border border-[#E3DBD0] bg-[#EFEAE1] shadow-[0_24px_60px_-32px_rgba(36,28,22,0.35)]">
              <Photo
                file="feature-craftsmanship.webp"
                alt="Handcrafted solid walnut dovetail drawer joinery and fine woodworking finish"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 1024px) 92vw, 46vw"
              />
            </div>

            <div className="liquid-glass-light-scrolled mt-4 flex items-center gap-4 rounded-2xl border p-4 sm:absolute sm:-right-6 sm:-bottom-6 sm:mt-0 sm:max-w-[270px] sm:p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#241C16] font-serif text-2xl font-medium text-[#E5CFA6] tabular-nums shadow-inner">
                22+
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#241C16]">Years of Craftsmanship</p>
                <p className="mt-0.5 text-[12px] text-[#6B5E52]">Ranip, Ahmedabad &amp; nearby areas</p>
              </div>
            </div>
          </div>
        </SafeReveal>

        <SafeReveal className="lg:col-span-6 lg:pl-4">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            A House Is Just the Beginning
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
            You imagine a home.
            <br />
            We take care of{" "}
            <em className="font-normal italic text-[#8F6D39]">everything else.</em>
          </h2>

          <p className="mt-6 text-[16px] leading-[1.8] text-[#4C4137]">
            Furniture. Modular kitchen. Electrical work. False ceiling. Lighting. Painting. The
            final curtain. Bringing your home together shouldn&apos;t mean juggling ten different
            contractors every week.
          </p>

          <p className="mt-4 text-[15px] leading-[1.8] text-[#6B5E52]">
            Based in Ranip, Ahmedabad, Gujarat, Shreeji Furniture — led personally by{" "}
            <span className="font-semibold text-[#241C16]">Nilesh Panchal (Narayanbhai)</span> —
            brings over 22 years of hands-on woodworking and interior execution to every home, with
            clear guidance on materials and genuine care in every corner.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#E3DBD0] pt-6 sm:grid-cols-2">
            {[
              "Single dedicated point of contact",
              "Built around everyday Indian living",
              "Practical material & finish advice",
              "Complete 2 BHK, 3 BHK & 4 BHK work",
            ].map((point) => (
              <div key={point} className="flex items-center gap-2.5 text-[13px] font-medium text-[#3B3129]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href="#services"
              className="liquid-glass-light-scrolled group inline-flex items-center gap-2.5 rounded-full border px-6 py-3 text-[14px] font-medium text-[#241C16] transition-all hover:-translate-y-0.5 hover:border-[#B08D57]"
            >
              <span>Discover our turnkey approach</span>
              <ArrowUpRight className="h-4 w-4 text-[#9A7844] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </SafeReveal>
      </div>
    </section>
  );
}
