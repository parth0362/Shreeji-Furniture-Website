"use client";

import {
  ArrowUpRight,
  Bath,
  Bed,
  BedDouble,
  Blinds,
  Lamp,
  Layers,
  Paintbrush,
  Plug,
  Sparkles,
} from "lucide-react";
import { ResponsiveImage as Photo } from "@/components/media/ResponsiveImage";
import { SafeReveal } from "@/components/SafeReveal";
import { FEATURED_SERVICES, SUPPORT_SERVICES, whatsappUrl } from "@/app/site-content";

const ICON_MAP = {
  bed: Bed,
  "bed-double": BedDouble,
  layers: Layers,
  plug: Plug,
  lamp: Lamp,
  paintbrush: Paintbrush,
  blinds: Blinds,
  bath: Bath,
  sparkles: Sparkles,
} as const;

export function ServicesBento() {
  return (
    <section id="services" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SafeReveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Services &amp; Capabilities
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
            Everything under <em className="font-normal italic text-[#8F6D39]">one roof.</em>
          </h2>
        </SafeReveal>
        <p className="max-w-sm text-[15px] leading-relaxed text-[#6B5E52]">
          From custom woodwork to electrical points, ceilings, and final curtains — one coordinated
          team handles every detail.
        </p>
      </div>

      <div data-reveal-group className="mt-10 grid gap-5 md:grid-cols-3">
        {FEATURED_SERVICES.map((service) => (
          <div key={service.name} data-reveal-item data-velocity-tilt>
            <a
              href={whatsappUrl(
                `Hello Shreeji Furniture, I would like to discuss ${service.name.toLowerCase()} for my home.`
              )}
              className="group relative block h-[320px] overflow-hidden rounded-[22px] bg-[#241C16] sm:h-[360px]"
            >
              <Photo
                file={service.image}
                alt={`${service.name} — Shreeji Furniture Ahmedabad`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 92vw, 32vw"
              />
              <div
                className="absolute inset-0 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,15,11,0.12) 0%, rgba(20,15,11,0.28) 48%, rgba(20,15,11,0.9) 100%)",
                }}
              />
              <div className="absolute top-5 right-5 left-5 flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#241C16]/55 text-[12px] font-medium text-[#E5CFA6] backdrop-blur-md">
                  {service.number}
                </span>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#241C16] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute right-6 bottom-6 left-6">
                <h3 className="font-serif text-[30px] leading-tight font-medium text-[#FAF7F2]">
                  {service.name}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#E7DFD3]">{service.desc}</p>
              </div>
            </a>
          </div>
        ))}
      </div>

      <div data-reveal-group className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SUPPORT_SERVICES.map((service) => {
          const Icon = ICON_MAP[service.icon];
          return (
            <div key={service.name} data-reveal-item className="h-full">
              <a
                href={whatsappUrl(
                  `Hello Shreeji Furniture, I would like to discuss ${service.name.toLowerCase()} for my home.`
                )}
                className="group flex h-full items-start gap-4 rounded-2xl border border-[#E3DBD0] bg-[#EFEAE1]/75 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C4A574] hover:bg-white hover:shadow-[0_14px_35px_-22px_rgba(36,28,22,0.3)]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DFD5C5] bg-white text-[#8F6D39] transition-colors group-hover:bg-[#241C16] group-hover:text-[#E5CFA6]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-[21px] font-medium text-[#241C16]">
                      {service.name}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#9A7844] opacity-70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#6B5E52]">{service.desc}</p>
                </div>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
