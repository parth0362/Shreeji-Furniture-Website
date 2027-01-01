"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUpRight, Clock, MapPin, User } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { WhatsAppIcon } from "@/components/site/BrandIcons";
import {
  DatePickerField,
  formatReadableDate,
  toLocalISODate,
} from "@/components/site/DatePickerField";
import { whatsappUrl } from "@/app/site-content";

const MIN_LEAD_HOURS = 3.5;

const TIME_SLOTS = [
  { id: "morning", label: "Morning", range: "10 AM – 1 PM", endHour: 13 },
  { id: "afternoon", label: "Afternoon", range: "2 PM – 5 PM", endHour: 17 },
  { id: "evening", label: "Evening", range: "5 PM – 8 PM", endHour: 20 },
  { id: "flexible", label: "Flexible", range: "Any suitable time", endHour: 20 },
] as const;

type SlotId = (typeof TIME_SLOTS)[number]["id"];

export function SiteVisitDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const [nowTick, setNowTick] = useState<number>(() => Date.now());

  useEffect(() => {
    if (open) {
      const frame = requestAnimationFrame(() => setNowTick(Date.now()));
      return () => cancelAnimationFrame(frame);
    }
  }, [open]);

  const { todayISO, tomorrowISO, currentHour } = useMemo(() => {
    const now = new Date(nowTick);
    const next = new Date(now);
    next.setDate(now.getDate() + 1);
    return {
      todayISO: toLocalISODate(now),
      tomorrowISO: toLocalISODate(next),
      currentHour: now.getHours() + now.getMinutes() / 60,
    };
  }, [nowTick]);

  const [visitDate, setVisitDate] = useState<string>(tomorrowISO);
  const [slotId, setSlotId] = useState<SlotId>("morning");
  const [status, setStatus] = useState<string>("");

  const isToday = visitDate === todayISO;

  const slotAvailability = useMemo(() => {
    const map: Record<SlotId, boolean> = {
      morning: true,
      afternoon: true,
      evening: true,
      flexible: true,
    };
    if (isToday) {
      TIME_SLOTS.forEach((slot) => {
        // Require at least 3.5 hours buffer before the slot ends today
        map[slot.id] = slot.endHour - currentHour >= MIN_LEAD_HOURS;
      });
    }
    return map;
  }, [isToday, currentHour]);

  const anySlotAvailable = Object.values(slotAvailability).some(Boolean);
  const effectiveSlotId: SlotId | null = slotAvailability[slotId]
    ? slotId
    : (TIME_SLOTS.find((s) => slotAvailability[s.id])?.id ?? null);

  function handleDateChange(nextISO: string) {
    setVisitDate(nextISO);
    if (nextISO === todayISO) {
      const firstOpen = TIME_SLOTS.find(
        (s) => s.endHour - currentHour >= MIN_LEAD_HOURS
      );
      if (firstOpen && !slotAvailability[slotId]) {
        setSlotId(firstOpen.id);
      }
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!effectiveSlotId) return;
    const form = new FormData(e.currentTarget);
    const area = String(form.get("area") || "").trim();
    const name = String(form.get("name") || "").trim();
    const selectedSlot = TIME_SLOTS.find((s) => s.id === effectiveSlotId) ?? TIME_SLOTS[0];

    const lines = [
      "Hello Shreeji Furniture, I would like to schedule a site visit.",
      `Preferred Date: ${formatReadableDate(visitDate)}`,
      `Preferred Time: ${selectedSlot.label} (${selectedSlot.range})`,
      `Area / Location: ${area}`,
    ];
    if (name) lines.push(`Name: ${name}`);

    setStatus("Opening WhatsApp with your preferred date and time slot.");
    window.location.href = whatsappUrl(lines.join("\n"));
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setStatus("");
        onOpenChange(next);
      }}
    >
      <DialogContent className="rounded-[26px] border border-white/75 bg-[#FAF7F2]/92 p-6 text-[#241C16] shadow-[0_32px_85px_-22px_rgba(24,18,13,0.48),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl sm:max-w-[500px] sm:p-8">
        <div>
          <p className="text-[10.5px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Free Site Measurement
          </p>
          <DialogTitle className="mt-1.5 font-serif text-[30px] leading-tight font-medium text-[#241C16]">
            Schedule a site visit.
          </DialogTitle>
          <DialogDescription className="mt-1.5 text-[13.5px] leading-relaxed text-[#6B5E52]">
            Pick your preferred date and time slot — we&apos;ll confirm availability directly on
            WhatsApp.
          </DialogDescription>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <DatePickerField
            label="Preferred date"
            name="date"
            value={visitDate}
            onChange={handleDateChange}
            minDateISO={todayISO}
            required
          />

          {/* Time Slot Pills (with 3.5-hour lead-time enforcement on Today) */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#3B3129]">
                <Clock className="h-3.5 w-3.5 text-[#9A7844]" aria-hidden="true" />
                Preferred time slot
              </p>
              {isToday && (
                <span className="text-[10.5px] font-medium text-[#8F6D39]">
                  3–4 hr notice needed
                </span>
              )}
            </div>

            <div
              role="group"
              aria-label="Preferred time slot"
              className="mt-2 grid grid-cols-2 gap-2.5"
            >
              {TIME_SLOTS.map((slot) => {
                const available = slotAvailability[slot.id];
                const active = available && effectiveSlotId === slot.id;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!available}
                    aria-pressed={active}
                    onClick={() => setSlotId(slot.id)}
                    className={`flex flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? "border-[#241C16] bg-[#241C16] text-[#FAF7F2] shadow-md"
                        : !available
                          ? "cursor-not-allowed border-[#E6DED2] bg-[#EFEAE1]/55 text-[#ABA093]"
                          : "liquid-glass-light-scrolled text-[#241C16] hover:border-[#C4A574]"
                    }`}
                  >
                    <span className="flex w-full items-center justify-between gap-1 text-[13px] font-semibold">
                      <span className={!available ? "line-through decoration-[#C9BDAE]" : ""}>
                        {slot.label}
                      </span>
                      {!available && (
                        <span className="text-[10px] font-medium text-[#9A8B79]">Unavailable</span>
                      )}
                    </span>
                    <span
                      className={`mt-0.5 text-[11.5px] tabular-nums ${
                        active
                          ? "text-[#DEC08A]"
                          : !available
                            ? "text-[#B5AA9D]"
                            : "text-[#6B5E52]"
                      }`}
                    >
                      {slot.range}
                    </span>
                  </button>
                );
              })}
            </div>

            {isToday && !anySlotAvailable && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D8C29C] bg-[#EFE5D2]/65 px-3.5 py-2.5 text-[12px] text-[#3B3129]">
                <span>No slots left today (need 3–4 hrs notice).</span>
                <button
                  type="button"
                  onClick={() => {
                    setVisitDate(tomorrowISO);
                    setSlotId("morning");
                  }}
                  className="font-semibold text-[#8F6D39] underline underline-offset-2 hover:text-[#241C16]"
                >
                  Switch to Tomorrow
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="text-[12px] font-medium text-[#4C4137]">Area / Location</span>
              <div className="relative mt-1">
                <MapPin
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9A8B7A]"
                  aria-hidden="true"
                />
                <input
                  name="area"
                  placeholder="e.g. Ranip, Gota"
                  required
                  minLength={2}
                  maxLength={120}
                  pattern=".*\S.*"
                  className="liquid-glass-light-scrolled w-full rounded-xl border py-2.5 pr-3 pl-9 text-[14px] text-[#241C16] placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="text-[12px] font-medium text-[#4C4137]">
                Your name <span className="font-normal text-[#8C7E71]">(optional)</span>
              </span>
              <div className="relative mt-1">
                <User
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9A8B7A]"
                  aria-hidden="true"
                />
                <input
                  name="name"
                  placeholder="Full name"
                  maxLength={100}
                  className="liquid-glass-light-scrolled w-full rounded-xl border py-2.5 pr-3 pl-9 text-[14px] text-[#241C16] placeholder:text-[#9F9182] focus:border-[#B08D57] focus:outline-none"
                />
              </div>
            </label>
          </div>

          <button
            type="submit"
            disabled={!anySlotAvailable}
            className={`inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold transition-all ${
              anySlotAvailable
                ? "liquid-brass-btn text-[#1C150F] hover:-translate-y-0.5"
                : "cursor-not-allowed bg-[#DDD5C8] text-[#8E8275]"
            }`}
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>
              {anySlotAvailable ? "Request Visit on WhatsApp" : "Choose Tomorrow or Later"}
            </span>
            {anySlotAvailable && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
          </button>

          <p className="text-center text-[11.5px] text-[#6B5E52]">
            All upcoming dates are open to request — final confirmation happens on WhatsApp.
          </p>

          {status && (
            <p
              role="status"
              className="rounded-xl border border-[#C4A574]/50 bg-[#EFE5D2]/60 px-4 py-2.5 text-center text-[12.5px] font-medium text-[#241C16]"
            >
              {status}
            </p>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
