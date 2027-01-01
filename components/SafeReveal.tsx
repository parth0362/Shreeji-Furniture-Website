"use client";

import type { ReactNode } from "react";

/**
 * Progressive-enhancement reveal wrapper.
 * SSR and no-JS render remain 100% visible (no CSS opacity: 0 gate).
 * `useAnimationRuntime` picks up `[data-reveal]` elements with GSAP ScrollTrigger
 * (transform + opacity only, 0.65s–0.75s, once, disabled for prefers-reduced-motion).
 */
export function SafeReveal({
  children,
  className = "",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  return (
    <div data-reveal={immediate ? "immediate" : "scroll"} className={className}>
      {children}
    </div>
  );
}
