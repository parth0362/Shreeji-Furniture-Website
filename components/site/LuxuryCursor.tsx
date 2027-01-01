"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MoveHorizontal } from "lucide-react";

type CursorMode = "default" | "link" | "view" | "drag" | "hidden";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

/**
 * Self-contained Architectural Luxury Cursor.
 * - Delete `<LuxuryCursor />` from `app/page.tsx` to remove 100% cleanly.
 * - Subtle trailing warm brass ambient spotlight glow.
 * - Sculptural SVG arrow pointer (auto-switches espresso/ivory on dark vs light surfaces).
 * - Clean icon-only liquid-glass halo morphs (no chunky text pills covering photos!).
 * - Velocity-reactive liquid stretch + fine brass click ripple.
 */
export function LuxuryCursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [onDark, setOnDark] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const pointerRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rippleIdRef = useRef(0);
  const posRef = useRef({
    x: -120,
    y: -120,
    gx: -120,
    gy: -120,
    tx: -120,
    ty: -120,
    vx: 0,
    vy: 0,
    visible: false,
  });

  useEffect(() => {
    const canUseFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canUseFinePointer || reduced) return;

    const enableFrame = requestAnimationFrame(() => setEnabled(true));

    document.documentElement.classList.add("has-luxury-cursor");
    const styleEl = document.createElement("style");
    styleEl.setAttribute("data-luxury-cursor", "true");
    styleEl.textContent = `
      html.has-luxury-cursor,
      html.has-luxury-cursor a,
      html.has-luxury-cursor button:not(:disabled) {
        cursor: none !important;
      }
      html.has-luxury-cursor input,
      html.has-luxury-cursor textarea,
      html.has-luxury-cursor select,
      html.has-luxury-cursor [contenteditable="true"] {
        cursor: text !important;
      }
      @keyframes lc-ripple {
        0% {
          transform: translate(-50%, -50%) scale(0.35);
          opacity: 0.72;
        }
        100% {
          transform: translate(-50%, -50%) scale(2.6);
          opacity: 0;
        }
      }
      .lc-ripple-ring {
        animation: lc-ripple 500ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }
    `;
    document.head.appendChild(styleEl);

    let rafId = 0;

    const detectMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, select, [contenteditable='true']")) return "hidden";
      if (target.closest("[role='dialog']")) return "default";
      if (target.closest(".comparison-slider, #transformation [role='tabpanel']")) return "drag";
      if (target.closest("#projects button[aria-label^='View '], #services [data-reveal-item] a")) {
        return "view";
      }
      if (target.closest("a, button")) return "link";
      return "default";
    };

    const detectDarkSurface = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      if (
        target.closest(
          'footer, [aria-label="Shreeji Furniture hero"], [aria-label="From empty home to completed home"], .bg-\\[\\#211913\\], .bg-\\[\\#241C16\\], .liquid-glass-nav-dark, .liquid-glass-walnut, #services [data-reveal-item] a'
        )
      ) {
        if (target.closest(".liquid-glass-light-scrolled")) return false;
        return true;
      }
      return false;
    };

    const tick = () => {
      const p = posRef.current;
      const dx = p.tx - p.x;
      const dy = p.ty - p.y;

      p.x += dx * 0.18;
      p.y += dy * 0.18;
      p.gx += (p.tx - p.gx) * 0.08;
      p.gy += (p.ty - p.gy) * 0.08;
      p.vx = dx;
      p.vy = dy;

      const speed = Math.min(Math.hypot(p.vx, p.vy), 42);
      const angle = Math.atan2(p.vy, p.vx) * (180 / Math.PI);
      const stretch = 1 + speed * 0.007;
      const squash = Math.max(0.86, 1 - speed * 0.0035);

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${p.tx}px, ${p.ty}px, 0)`;
        pointerRef.current.style.opacity = p.visible ? "1" : "0";
      }

      if (haloRef.current) {
        const stretchTransform =
          speed > 2 ? ` rotate(${angle}deg) scale(${stretch}, ${squash}) rotate(${-angle}deg)` : "";
        haloRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)${stretchTransform}`;
        haloRef.current.style.opacity = p.visible ? "1" : "0";
      }

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${p.gx}px, ${p.gy}px, 0) translate(-50%, -50%)`;
        glowRef.current.style.opacity = p.visible ? "1" : "0";
      }

      rafId = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      posRef.current.tx = event.clientX;
      posRef.current.ty = event.clientY;
      if (!posRef.current.visible) {
        posRef.current.x = event.clientX;
        posRef.current.y = event.clientY;
        posRef.current.gx = event.clientX;
        posRef.current.gy = event.clientY;
        posRef.current.visible = true;
      }
      setMode(detectMode(event.target));
      setOnDark(detectDarkSurface(event.target));
    };

    const onLeave = () => {
      posRef.current.visible = false;
    };

    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      setPressed(true);
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-3), { id, x: event.clientX, y: event.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 520);
    };

    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(enableFrame);
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-luxury-cursor");
      styleEl.remove();
    };
  }, []);

  if (!enabled || mode === "hidden") return null;

  const showIconHalo = mode === "view" || mode === "drag";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      {/* Subtle warm brushed-brass ambient spotlight glow */}
      <div
        ref={glowRef}
        className="fixed top-0 left-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background: onDark
            ? "radial-gradient(circle, rgba(222,192,138,0.14) 0%, rgba(196,158,101,0.04) 45%, transparent 72%)"
            : "radial-gradient(circle, rgba(196,158,101,0.16) 0%, rgba(184,147,86,0.05) 42%, transparent 70%)",
        }}
      />

      {/* Expanding fine brushed-brass click ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="lc-ripple-ring fixed h-6 w-6 rounded-full border border-[#C49E65]"
          style={{ left: r.x, top: r.y }}
        />
      ))}

      {/* Clean icon-only liquid-glass halo (no chunky text pills blocking photos!) */}
      <div
        ref={haloRef}
        className="fixed top-0 left-0 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-[width,height,background,border-color,box-shadow,transform] duration-250 ease-out ${
            showIconHalo
              ? "h-11 w-11 border-[#E5CFA6]/75 bg-[#241C16]/40 text-[#F3E2BF] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_-8px_rgba(12,9,6,0.45)] backdrop-blur-md"
              : mode === "link"
                ? "h-11 w-11 border-[#C49E65]/80 bg-[#C49E65]/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_0_20px_rgba(196,158,101,0.28)] backdrop-blur-[2px]"
                : onDark
                  ? "h-9 w-9 border-white/30 bg-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-[2px]"
                  : "h-9 w-9 border-[#B89356]/48 bg-[#FAF7F2]/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_4px_14px_-4px_rgba(36,28,22,0.18)] backdrop-blur-[2px]"
          } ${pressed ? "scale-88" : "scale-100"}`}
        >
          {mode === "view" && <ArrowUpRight className="h-4.5 w-4.5" strokeWidth={1.75} />}
          {mode === "drag" && <MoveHorizontal className="h-4.5 w-4.5" strokeWidth={1.75} />}
        </div>
      </div>

      {/* Crisp sculptural architectural arrow pointer */}
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 opacity-0 transition-opacity duration-150 will-change-transform"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className={`-mt-[2px] -ml-[2px] drop-shadow-[0_2px_6px_rgba(20,14,10,0.32)] transition-all duration-150 ${
            showIconHalo ? "scale-0 opacity-0" : pressed ? "scale-90 opacity-100" : "scale-100 opacity-100"
          }`}
        >
          <path
            d="M4.2 3.2L19.4 10.6L12.1 12.6L9.2 19.6L4.2 3.2Z"
            fill={onDark ? "#FAF7F2" : "#241C16"}
            stroke="#C8A262"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
