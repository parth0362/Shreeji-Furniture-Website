"use client";

import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_RAW,
  whatsappUrl,
} from "@/app/site-content";

export function FooterAndBar() {
  return (
    <>
      <footer className="bg-[#1B140F] pt-16 pb-24 text-[#FAF7F2] sm:pb-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <a href="#" className="inline-flex flex-col leading-none">
                <span className="font-serif text-[32px] font-medium tracking-[0.14em] text-[#FAF7F2]">
                  SHREEJI
                </span>
                <span className="mt-1 text-[9.5px] font-medium tracking-[0.24em] text-[#C4A574] uppercase">
                  Furniture &amp; Interiors
                </span>
              </a>
              <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#C9BDAE]">
                Furniture &amp; turnkey interior contractor based in Ranip, Ahmedabad, Gujarat.
                Over 22 years of custom craftsmanship and dependable home handover.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[12px] font-semibold tracking-[0.18em] text-[#D4B17C] uppercase">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8CEC0]">
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="transition-colors hover:text-white">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#contact" className="transition-colors hover:text-white">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-[12px] font-semibold tracking-[0.18em] text-[#D4B17C] uppercase">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8CEC0]">
                {[
                  "Complete Home Furniture",
                  "Modular Kitchen",
                  "Custom Wardrobes & Beds",
                  "False Ceiling & Lighting",
                  "Full Turnkey Projects",
                ].map((item) => (
                  <li key={item}>
                    <a href="#services" className="transition-colors hover:text-white">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-[12px] font-semibold tracking-[0.18em] text-[#D4B17C] uppercase">
                Connect
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14px] text-[#D8CEC0]">
                <li>
                  <a href={`tel:+${PHONE_RAW}`} className="transition-colors hover:text-white">
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl()}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Instagram <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    Facebook <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-[12px] text-[#9E9082]">{INSTAGRAM_HANDLE}</p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-[12px] text-[#A89A8A] sm:flex-row">
            <span>© {new Date().getFullYear()} Shreeji Furniture. All rights reserved.</span>
            <span>Thoughtfully made. Completely yours.</span>
          </div>
        </div>
      </footer>

      <div className="fixed right-6 bottom-6 z-40 hidden flex-col gap-2.5 sm:flex">
        <a
          href={`tel:+${PHONE_RAW}`}
          aria-label={`Call Shreeji Furniture at ${PHONE_DISPLAY}`}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E3DBD0] bg-[#FAF7F2] text-[#241C16] shadow-md transition-all hover:scale-105 hover:bg-[#EFEAE1]"
        >
          <Phone className="h-5 w-5 text-[#B08D57]" aria-hidden="true" />
        </a>
        <a
          href={whatsappUrl()}
          aria-label="Chat with Shreeji Furniture on WhatsApp"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D9BE8F]/40 bg-[#241C16] text-[#E5CFA6] shadow-[0_14px_35px_-10px_rgba(36,28,22,0.55)] transition-all hover:scale-105 hover:bg-[#3A2E25]"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      </div>

      <div className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-2 border-t border-[#E3DBD0] bg-[#FAF7F2]/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-lg sm:hidden">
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
          <MessageCircle className="h-4 w-4 text-[#D9BE8F]" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
