"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_RAW, whatsappUrl } from "@/app/site-content";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? "pt-3" : "pt-7 sm:pt-9 lg:pt-11"
        }`}
      >
        <div
          className={`mx-auto max-w-[1480px] transition-all duration-300 ${
            scrolled ? "px-4 sm:px-6 lg:px-8" : "px-7 sm:px-10 lg:px-12"
          }`}
        >
          <div
            className={`flex h-14 items-center justify-between rounded-full border pr-2 pl-5 transition-all duration-300 sm:h-[58px] sm:pr-2.5 sm:pl-7 ${
              scrolled
                ? "liquid-glass-light-scrolled text-[#241C16]"
                : "liquid-glass-nav-dark text-[#FAF7F2]"
            }`}
          >
            {/* Brand Mark + Wordmark */}
            <a
              href="#"
              aria-label="Shreeji Furniture home"
              className="flex items-center gap-2.5 leading-none"
            >
              <Image
                src="/logo-mark.webp"
                alt="Shreeji Furniture logo"
                width={36}
                height={36}
                priority
                unoptimized
                className="h-8 w-8 rounded-lg border border-[#DEC08A]/35 object-cover shadow-sm sm:h-9 sm:w-9"
              />
              <span className="font-serif text-[21px] font-medium tracking-[0.16em] sm:text-[23px]">
                SHREEJI
              </span>
              <span
                aria-hidden="true"
                className={`hidden h-3.5 w-[1px] sm:inline-block ${
                  scrolled ? "bg-[#C8B9A6]" : "bg-[#E5CFA6]/45"
                }`}
              />
              <span
                className={`hidden text-[9.5px] font-medium tracking-[0.22em] uppercase sm:inline-block ${
                  scrolled ? "text-[#7A6A58]" : "text-[#E5CFA6]"
                }`}
              >
                Furniture
              </span>
            </a>

            {/* Center Links */}
            <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex lg:gap-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-medium tracking-[0.01em] transition-all lg:px-4 ${
                    scrolled
                      ? "text-[#4A3D32] hover:bg-[#241C16]/8 hover:text-[#1C150F]"
                      : "text-[#EFE7DA] hover:bg-white/12 hover:text-[#FAF7F2]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right Action */}
            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className={`hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition-all hover:-translate-y-[1px] sm:inline-flex ${
                  scrolled
                    ? "bg-[#241C16] text-[#FAF7F2] hover:bg-[#3A2E25]"
                    : "liquid-brass-btn text-[#1C150F]"
                }`}
              >
                <span>Free Estimate</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors md:hidden ${
                  scrolled
                    ? "border-[#CFC4B5] bg-white/60 text-[#241C16]"
                    : "border-white/25 bg-white/10 text-[#FAF7F2]"
                }`}
              >
                <Menu className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="rounded-3xl border-[#E3DBD0] bg-[#FAF7F2] p-6 text-[#241C16] sm:max-w-md sm:p-8">
          <div className="flex items-center gap-3.5">
            <Image
              src="/logo-small.webp"
              alt="Shreeji Furniture emblem"
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 shrink-0 rounded-full shadow-md"
            />
            <div>
              <DialogTitle className="font-serif text-2xl font-medium tracking-[0.08em]">
                SHREEJI
              </DialogTitle>
              <DialogDescription className="mt-0.5 text-xs text-[#6B5E52]">
                Furniture &amp; Turnkey Interiors · Ranip, Ahmedabad
              </DialogDescription>
            </div>
          </div>

          <nav className="mt-5 flex flex-col border-t border-[#E3DBD0]" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-[#E3DBD0] py-4 font-serif text-2xl text-[#241C16] transition-colors hover:text-[#B08D57]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-5 w-5 text-[#B08D57]" aria-hidden="true" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between border-b border-[#E3DBD0] py-4 font-serif text-2xl text-[#241C16] transition-colors hover:text-[#B08D57]"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-5 w-5 text-[#B08D57]" aria-hidden="true" />
            </a>
          </nav>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <a
              href={`tel:+${PHONE_RAW}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D9CFC2] bg-white px-4 py-3 text-sm font-medium text-[#241C16]"
            >
              <Phone className="h-4 w-4 text-[#B08D57]" />
              Call
            </a>
            <a
              href={whatsappUrl()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#241C16] px-4 py-3 text-sm font-medium text-[#FAF7F2]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#D9BE8F]" />
              WhatsApp
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-[#6B5E52] tabular-nums">{PHONE_DISPLAY}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
