"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function scrollImmediately(top: number) {
  window.scrollTo({ top, behavior: "instant" });
}

function isLowPowerDevice(): boolean {
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  return false;
}

/**
 * Unified GSAP + ScrollTrigger runtime (Phase 4 + Phase 4B Velocity Tilt).
 * - Gentle fade + slide-up for headings and blocks (0.7s, once)
 * - Small stagger (0.08s) for card groups (`[data-reveal-group]` > `[data-reveal-item]`)
 * - Velocity Tilt on `[data-velocity-tilt]` image cards only (`±4°` max, eased back to 0)
 * - Velocity Tilt disabled on low-power devices and prefers-reduced-motion
 * - Transform and opacity ONLY
 * - Zero pinned scroll traps
 * - Progressive enhancement: content stays visible if JS fails
 */
export function useAnimationRuntime(hero: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let ctx: ReturnType<typeof gsap.context> | undefined;
    let velocityTrigger: ScrollTrigger | undefined;
    let resetTimer: ReturnType<typeof setTimeout> | undefined;
    let refreshFrame = 0;
    let disposed = false;

    const refresh = () => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    };

    try {
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Subtle hero backdrop parallax (transform only)
        if (hero.current) {
          gsap.to(".hero-photo", {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: hero.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Immediate above-the-fold hero copy entrance (0.7s, transform + opacity only)
        gsap.utils.toArray<HTMLElement>('[data-reveal="immediate"]').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
        });

        // Scroll-triggered single headings and blocks (0.7s, once)
        gsap.utils.toArray<HTMLElement>('[data-reveal="scroll"]').forEach((el) => {
          if (el.closest("[data-reveal-group]")) return;
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        });

        // Staggered card groups (0.65s each, 0.08s stagger, once)
        gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>("[data-reveal-item]");
          if (!items.length) return;
          gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: group,
              start: "top 86%",
              once: true,
            },
          });
        });

        // Phase 4B — Velocity Tilt on image cards only (strictly ≤ 4 deg, disabled on low-power devices)
        if (!isLowPowerDevice()) {
          const clampTilt = gsap.utils.clamp(-4, 4);
          const resetTilt = () => {
            const currentCards = gsap.utils.toArray<HTMLElement>("[data-velocity-tilt]");
            if (!currentCards.length) return;
            gsap.to(currentCards, {
              skewY: 0,
              duration: 0.4,
              ease: "power3.out",
              overwrite: "auto",
            });
          };

          velocityTrigger = ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              const velocity = self.getVelocity();
              const angle = clampTilt(velocity / 600);
              const cards = gsap.utils.toArray<HTMLElement>("[data-velocity-tilt]");
              if (cards.length) {
                gsap.to(cards, {
                  skewY: angle,
                  duration: 0.16,
                  ease: "power2.out",
                  overwrite: "auto",
                });
              }
              if (resetTimer) clearTimeout(resetTimer);
              resetTimer = setTimeout(resetTilt, 120);
            },
          });
        }
      });

      refresh();
    } catch (error) {
      ctx?.revert();
      console.warn("ScrollTrigger animations unavailable; content remains visible.", error);
    }

    const onLoad = (event: Event) => {
      if (event.target instanceof HTMLImageElement) refresh();
    };
    const onGalleryLayout = () => refresh();

    document.addEventListener("load", onLoad, true);
    window.addEventListener("resize", refresh);
    window.addEventListener("gallery-layout", onGalleryLayout);
    document.fonts?.ready.then(() => {
      if (!disposed) refresh();
    });

    return () => {
      disposed = true;
      if (resetTimer) clearTimeout(resetTimer);
      cancelAnimationFrame(refreshFrame);
      velocityTrigger?.kill();
      document.removeEventListener("load", onLoad, true);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("gallery-layout", onGalleryLayout);
      ctx?.revert();
    };
  }, [hero]);
}
