"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, MessageCircle } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_RAW, whatsappUrl } from "@/app/site-content";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2.5 sm:py-3" : "py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div
            className={`flex h-16 items-center justify-between rounded-2xl border px-4 transition-all duration-300 sm:h-[70px] sm:px-6 ${
              scrolled
                ? "border-[#E3DBD0]/90 bg-[#FAF7F2]/92 shadow-[0_10px_35px_-18px_rgba(36,28,22,0.28)] backdrop-blur-xl"
                : "border-white/25 bg-[#FAF7F2]/88 shadow-[0_8px_30px_-16px_rgba(36,28,22,0.2)] backdrop-blur-lg"
            }`}
          >
            <a
              href="#"
              aria-label="Shreeji Furniture home"
              className="group flex flex-col leading-none text-[#241C16]"
            >
              <span className="font-serif text-[26px] font-semibold tracking-[0.14em] sm:text-[28px]">
                SHREEJI
              </span>
              <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-[#6B5E52] uppercase">
                Furniture &amp; Interiors
              </span>
            </a>

            <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="relative py-1 text-[14px] font-medium text-[#3D332B] transition-colors hover:text-[#241C16] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#B08D57] after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="#contact"
                className="hidden items-center gap-2 rounded-full bg-[#241C16] px-5 py-2.5 text-[13px] font-medium text-[#FAF7F2] transition-all hover:bg-[#3A2E25] hover:shadow-md sm:inline-flex"
              >
                <span>Free Estimate</span>
                <ArrowUpRight className="h-4 w-4 text-[#D9BE8F]" aria-hidden="true" />
              </a>

              <button
                type="button"
                aria-label="Open navigation menu"
                onClick={() => setMenuOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D9CFC2] bg-white/80 text-[#241C16] transition-colors hover:bg-[#EFEAE1] lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="rounded-2xl border-[#E3DBD0] bg-[#FAF7F2] p-6 text-[#241C16] sm:max-w-md sm:p-8">
          <DialogTitle className="font-serif text-3xl font-medium tracking-[0.06em]">
            SHREEJI
          </DialogTitle>
          <DialogDescription className="text-sm text-[#6B5E52]">
            Complete Furniture &amp; Turnkey Interiors · Ranip, Ahmedabad
          </DialogDescription>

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
              <MessageCircle className="h-4 w-4 text-[#D9BE8F]" />
              WhatsApp
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-[#6B5E52]">{PHONE_DISPLAY}</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
