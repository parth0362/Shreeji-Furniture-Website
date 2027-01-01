"use client";

import { useState } from "react";

interface SquashToggleProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  offLabel: string;
  onLabel: string;
  ariaLabel: string;
}

export function SquashToggle({
  checked,
  onChange,
  offLabel,
  onLabel,
  ariaLabel,
}: SquashToggleProps) {
  const [anim, setAnim] = useState<"on" | "off" | "none">("none");

  const toggle = () => {
    const next = !checked;
    setAnim(next ? "on" : "off");
    onChange(next);
  };

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E3DBD0] bg-[#EFEAE1] px-4 py-1.5">
      <span
        className={`text-[12.5px] font-medium ${
          !checked ? "text-[#241C16] underline decoration-[#B08D57] underline-offset-4" : "text-[#6B5E52]"
        }`}
      >
        {offLabel}
      </span>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel}
        onClick={toggle}
        className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full border p-1 transition-colors duration-200 motion-reduce:transition-none ${
          checked
            ? "border-[#B08D57] bg-[#B08D57]"
            : "border-[#241C16] bg-[#241C16]"
        }`}
      >
        <span
          data-state={checked ? "on" : "off"}
          data-anim={anim}
          onAnimationEnd={() => setAnim("none")}
          className="ds-toggle-knob inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FAF7F2] shadow-sm"
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full border ${
              checked ? "border-[#B08D57] bg-[#B08D57]" : "border-[#241C16] bg-transparent"
            }`}
          />
        </span>
      </button>

      <span
        className={`text-[12.5px] font-medium ${
          checked ? "text-[#241C16] underline decoration-[#B08D57] underline-offset-4" : "text-[#6B5E52]"
        }`}
      >
        {onLabel}
      </span>
    </div>
  );
}
