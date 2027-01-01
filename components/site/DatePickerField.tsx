"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

export function toLocalISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseLocalISODate(iso: string): Date | null {
  if (!iso) return null;
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export function formatReadableDate(iso: string): string {
  const parsed = parseLocalISODate(iso);
  if (!parsed) return "Select a date";
  return parsed.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface DatePickerFieldProps {
  label?: string;
  name?: string;
  value: string;
  onChange: (iso: string) => void;
  minDateISO?: string;
  placeholder?: string;
  required?: boolean;
}

/**
 * Reusable Liquid-Glass Warm Walnut & Brass Date Picker component.
 * - Identical luxury calendar across Windows, Mac, Android, and iPhone.
 * - Blocks ONLY past dates (before minDateISO / today).
 * - Quick Today / Tomorrow jumps, outside-click & Escape close.
 */
export function DatePickerField({
  label,
  name,
  value,
  onChange,
  minDateISO,
  placeholder = "Choose a date",
  required = false,
}: DatePickerFieldProps) {
  const { today, tomorrow } = useMemo(() => {
    const now = new Date();
    const t = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tm = new Date(t);
    tm.setDate(t.getDate() + 1);
    return { today: t, tomorrow: tm };
  }, []);

  const minDate = useMemo(() => {
    if (!minDateISO) return today;
    return parseLocalISODate(minDateISO) ?? today;
  }, [minDateISO, today]);

  const selectedDate = useMemo(() => parseLocalISODate(value), [value]);

  const [open, setOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<Date>(() => {
    const base = selectedDate ?? minDate;
    return new Date(base.getFullYear(), base.getMonth(), 1);
  });

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const canGoPrev =
    year > minDate.getFullYear() ||
    (year === minDate.getFullYear() && month > minDate.getMonth());

  const monthLabel = viewMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const cells: Array<Date | null> = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(new Date(year, month, day));

  return (
    <div ref={wrapperRef} className="relative">
      {label && (
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#3B3129]">
          <CalendarIcon className="h-3.5 w-3.5 text-[#9A7844]" aria-hidden="true" />
          {label}
        </span>
      )}

      {name && <input type="hidden" name={name} value={value} required={required} />}

      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          if (!open && selectedDate) {
            setViewMonth(new Date(selectedDate.getFullYear(), selectedDate.getMonth(), 1));
          }
          setOpen((prev) => !prev);
        }}
        className={`liquid-glass-light-scrolled mt-1.5 flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left font-sans text-[14.5px] transition-all ${
          open ? "border-[#B08D57] ring-2 ring-[#B08D57]/20" : "hover:border-[#C4A574]"
        }`}
      >
        <span className="flex items-center gap-2.5 tabular-nums">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#241C16]/8 text-[#9A7844]">
            <CalendarIcon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className={value ? "font-semibold text-[#241C16]" : "text-[#9F9182]"}>
            {value ? formatReadableDate(value) : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#8F7F6E] transition-transform duration-200 ${
            open ? "rotate-180 text-[#9A7844]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose date"
          className="absolute top-[calc(100%+10px)] right-0 left-0 z-50 rounded-[22px] border border-white/80 bg-[#FAF7F2]/92 p-4 shadow-[0_28px_65px_-16px_rgba(24,18,13,0.42),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl"
        >
          {/* Month Header */}
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              disabled={!canGoPrev}
              aria-label="Previous month"
              onClick={() => setViewMonth(new Date(year, month - 1, 1))}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                canGoPrev
                  ? "liquid-glass-light-scrolled text-[#241C16] hover:border-[#B08D57]"
                  : "cursor-not-allowed border-transparent bg-transparent text-[#CFC4B5]"
              }`}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-serif text-[20px] font-medium text-[#241C16]">{monthLabel}</span>

            <button
              type="button"
              aria-label="Next month"
              onClick={() => setViewMonth(new Date(year, month + 1, 1))}
              className="liquid-glass-light-scrolled flex h-8 w-8 items-center justify-center rounded-full border text-[#241C16] transition-all hover:border-[#B08D57]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Weekday Row */}
          <div className="mb-2 grid grid-cols-7 border-b border-[#E5DDD1]/80 pb-2 text-center">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="text-[10.5px] font-semibold tracking-[0.1em] text-[#8F7F6E] uppercase"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Day Grid */}
          <div className="grid grid-cols-7 gap-1">
            {cells.map((date, idx) => {
              if (!date) return <span key={`empty-${idx}`} aria-hidden="true" />;
              const iso = toLocalISODate(date);
              const isPast = date.getTime() < minDate.getTime();
              const isToday = date.getTime() === today.getTime();
              const isSelected = value === iso;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isPast}
                  aria-label={formatReadableDate(iso)}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onChange(iso);
                    setOpen(false);
                  }}
                  className={`flex h-9 w-full items-center justify-center rounded-full text-[13px] tabular-nums transition-all ${
                    isSelected
                      ? "bg-[#241C16] font-semibold text-[#E5CFA6] shadow-[0_6px_16px_-6px_rgba(36,28,22,0.55)]"
                      : isPast
                        ? "cursor-not-allowed text-[#C8BCAE] line-through decoration-[#D8CEC0]"
                        : isToday
                          ? "border border-[#B89356] bg-[#EFE5D2]/75 font-semibold text-[#241C16] hover:bg-[#E7D6B7]"
                          : "font-medium text-[#2F261E] hover:bg-white/90 hover:shadow-sm"
                  }`}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {/* Quick Jump Liquid-Glass Footer */}
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E5DDD1]/80 pt-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onChange(toLocalISODate(today));
                  setViewMonth(new Date(today.getFullYear(), today.getMonth(), 1));
                  setOpen(false);
                }}
                className="rounded-full border border-[#DFD5C7] bg-white/80 px-3 py-1 text-[11.5px] font-semibold text-[#241C16] transition-colors hover:border-[#B08D57]"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => {
                  onChange(toLocalISODate(tomorrow));
                  setViewMonth(new Date(tomorrow.getFullYear(), tomorrow.getMonth(), 1));
                  setOpen(false);
                }}
                className="rounded-full border border-[#DFD5C7] bg-white/80 px-3 py-1 text-[11.5px] font-semibold text-[#8F6D39] transition-colors hover:border-[#B08D57]"
              >
                Tomorrow
              </button>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[11.5px] font-medium text-[#6B5E52] transition-colors hover:text-[#241C16]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
