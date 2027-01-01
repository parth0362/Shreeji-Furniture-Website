"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

interface SlidingTabBarProps<T extends string> {
  items: readonly T[];
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  className?: string;
}

export function SlidingTabBar<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
  className = "",
}: SlidingTabBarProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pill, setPill] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false });

  const measure = useCallback(() => {
    const list = listRef.current;
    const activeIndex = items.indexOf(value);
    const activeBtn = buttonRefs.current[activeIndex];
    if (!list || !activeBtn) return;

    setPill({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  }, [items, value]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = -1;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % items.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = items.length - 1;

    if (nextIndex >= 0) {
      event.preventDefault();
      onChange(items[nextIndex]);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`no-scrollbar relative inline-flex max-w-full flex-nowrap gap-1.5 overflow-x-auto rounded-full border border-[#E3DBD0] bg-[#EFEAE1] p-1.5 md:flex-wrap ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-0 rounded-full bg-[#241C16] shadow-sm transition-[transform,width,height] duration-300 ease-out motion-reduce:transition-none ${
          pill.ready ? "opacity-100" : "opacity-0"
        }`}
        style={{
          width: pill.width,
          height: pill.height,
          transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
        }}
      />

      {items.map((item, index) => {
        const selected = item === value;
        return (
          <button
            key={item}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(item)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`relative z-10 shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 motion-reduce:transition-none sm:px-5 ${
              selected ? "text-[#FAF7F2]" : "text-[#4C4137] hover:text-[#241C16]"
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  );
}
