"use client";

import Image from "next/image";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/site/BrandIcons";
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  OWNER_DISPLAY,
  PHONE_DISPLAY,
  PHONE_RAW,
  whatsappUrl,
} from "@/app/site-content";

export function FooterAndBar() {
  return (
    <>
      <footer className="mx-auto max-w-[1720px] px-3 pb-24 sm:px-5 sm:pb-6 lg:px-6">
        <div className="relative overflow-hidden rounded-[24px] bg-[#1A130E] px-6 pt-14 pb-8 text-[#FAF7F2] shadow-[0_30px_80px_-30px_rgba(20,14,10,0.65)] sm:px-10 sm:pt-16 lg:rounded-[30px] lg:px-16 lg:pt-20">
          {/* Subtle ambient warm brass corner glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 right-0 h-[380px] w-[480px] rounded-full opacity-22 blur-3xl"
            style={{
              background: "radial-gradient(circle, #C8A46C 0%, transparent 70%)",
            }}
          />

          {/* Top Luxury Conversion Band */}
          <div className="relative z-10 flex flex-col justify-between gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#DEC08A] uppercase">
                Start Your Home Project
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.06] font-normal tracking-[-0.02em] text-[#FAF7F2]">
                One team for your{" "}
                <em className="font-normal italic text-[#E7D0A4]">complete home.</em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl()}
                className="liquid-brass-btn inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full px-7 py-3 text-[13.5px] font-semibold text-[#1C150F] transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Start on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:+${PHONE_RAW}`}
                className="liquid-glass-pill inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border px-6 py-3 text-[13.5px] font-medium text-[#FAF7F2] tabular-nums transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 text-[#DEC08A]" aria-hidden="true" />
                <span>{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Middle Columns */}
          <div className="relative z-10 mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <a href="#" className="inline-flex items-center gap-4 leading-none">
                <Image
                  src="/logo.webp"
                  alt="Shreeji Furniture crest logo"
                  width={96}
                  height={96}
                  unoptimized
                  className="h-20 w-20 shrink-0 rounded-full shadow-[0_12px_28px_-10px_rgba(0,0,0,0.6)] sm:h-24 sm:w-24"
                />
                <span className="flex flex-col">
                  <span className="font-serif text-[28px] font-medium tracking-[0.16em] text-[#FAF7F2]">
                    SHREEJI
                  </span>
                  <span className="mt-1 text-[10px] font-medium tracking-[0.24em] text-[#DEC08A] uppercase">
                    Furniture
                  </span>
                </span>
              </a>
              <p className="mt-5 max-w-sm text-[14px] leading-[1.8] text-[#C8BBA9]">
                Furniture &amp; turnkey interior contractor with 22+ years of hands-on
                craftsmanship across Ahmedabad homes.
              </p>

              <p className="mt-3 text-[13px] font-medium text-[#E7D0A4]">
                Proprietor: {OWNER_DISPLAY}
              </p>

              <div className="mt-5 flex items-start gap-2.5 text-[13.5px] text-[#DDD3C5]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DEC08A]" aria-hidden="true" />
                <span>Ranip, Ahmedabad, Gujarat · Serving nearby areas</span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#DEC08A] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8CEC0]">
                <li>
                  <a href="#" className="transition-colors hover:text-[#FAF7F2]">
                    Home
                  </a>
                </li>
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="transition-colors hover:text-[#FAF7F2]">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="transition-colors hover:text-[#FAF7F2]">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#DEC08A] uppercase">
                What We Do
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8CEC0]">
                {[
                  "Complete Home Furniture",
                  "Modular Kitchen",
                  "Custom Wardrobes & Beds",
                  "TV Units & False Ceiling",
                  "Full Turnkey Projects",
                ].map((item) => (
                  <li key={item}>
                    <a href="#services" className="transition-colors hover:text-[#FAF7F2]">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#DEC08A] uppercase">
                Follow
              </h3>
              <div className="mt-4 flex flex-col items-start gap-2.5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#DEC08A]" />
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
                >
                  <FacebookIcon className="h-4 w-4 text-[#DEC08A]" />
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
                </a>
                <a
                  href={whatsappUrl()}
                  className="liquid-glass-pill inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12.5px] font-medium text-[#FAF7F2]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#DEC08A]" />
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DEC08A]" />
                </a>
              </div>
              <p className="mt-3 text-[12px] text-[#A89A8A]">{INSTAGRAM_HANDLE}</p>
            </div>
          </div>

          {/* Monumental Subtle Watermark Signature */}
          <div
            aria-hidden="true"
            className="pointer-events-none mt-12 select-none overflow-hidden pb-3 text-center font-serif text-[clamp(4.2rem,14vw,12rem)] leading-[1.08] font-normal tracking-[0.18em] text-[#FAF7F2]/[0.045]"
          >
            SHREEJI
          </div>

          {/* Bottom Legal Row */}
          <div className="relative z-10 mt-6 flex flex-col justify-between gap-2 border-t border-white/12 pt-6 text-[12px] text-[#A89A8A] sm:flex-row">
            <span>© {new Date().getFullYear()} Shreeji Furniture. All rights reserved.</span>
            <span>Ranip, Ahmedabad · 22+ Years of Craftsmanship</span>
          </div>
        </div>
      </footer>

      {/* Desktop floating Call & WhatsApp controls */}
      <div className="fixed right-6 bottom-6 z-40 hidden flex-col gap-2.5 sm:flex">
        <a
          href={`tel:+${PHONE_RAW}`}
          aria-label={`Call Shreeji Furniture at ${PHONE_DISPLAY}`}
          className="liquid-glass-light-scrolled flex h-12 w-12 items-center justify-center rounded-full border text-[#241C16] transition-transform hover:scale-105"
        >
          <Phone className="h-5 w-5 text-[#B08D57]" aria-hidden="true" />
        </a>
        <a
          href={whatsappUrl()}
          aria-label="Chat with Shreeji Furniture on WhatsApp"
          className="liquid-glass-walnut flex h-14 w-14 items-center justify-center rounded-full border text-[#E5CFA6] transition-transform hover:scale-105"
        >
          <WhatsAppIcon className="h-6 w-6" />
        </a>
      </div>

      {/* Mobile sticky Call / WhatsApp bar */}
      <div className="liquid-glass-light-scrolled fixed right-0 bottom-0 left-0 z-40 grid grid-cols-2 border-t px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden">
        <a
          href={`tel:+${PHONE_RAW}`}
          className="mr-1.5 inline-flex items-center justify-center gap-2 rounded-full border border-[#241C16]/25 bg-white py-3 text-[13.5px] font-semibold text-[#241C16]"
        >
          <Phone className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
          Call Us
        </a>
        <a
          href={whatsappUrl()}
          className="ml-1.5 inline-flex items-center justify-center gap-2 rounded-full bg-[#241C16] py-3 text-[13.5px] font-semibold text-[#FAF7F2]"
        >
          <WhatsAppIcon className="h-4.5 w-4.5 text-[#D9BE8F]" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
