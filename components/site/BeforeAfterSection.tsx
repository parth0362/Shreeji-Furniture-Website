"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { SafeReveal } from "@/components/SafeReveal";
import { Slider } from "@/components/ui/slider";
import { SkeletonImage } from "@/components/site/SkeletonImage";
import { SlidingTabBar } from "@/components/site/SlidingTabBar";
import { SquashToggle } from "@/components/site/SquashToggle";

const ROOMS = ["Living Room", "Bedroom", "Kitchen"] as const;
type RoomLabel = (typeof ROOMS)[number];

const ROOM_FILE: Record<RoomLabel, string> = {
  "Living Room": "living",
  Bedroom: "bedroom",
  Kitchen: "kitchen",
};

export function BeforeAfterSection() {
  const [room, setRoom] = useState<RoomLabel>("Living Room");
  const [amount, setAmount] = useState<number>(50);
  const file = ROOM_FILE[room];
  const isAfter = amount >= 50;

  return (
    <section
      id="transformation"
      className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 sm:py-24 lg:px-10"
    >
      <SafeReveal className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
          Before &amp; After
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
          See the <em className="font-normal italic text-[#8F6D39]">transformation.</em>
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#6B5E52]">
          Drag the handle across or toggle between empty and completed room views to see the
          difference thoughtful carpentry and lighting make.
        </p>
      </SafeReveal>

      <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
        <SlidingTabBar
          items={ROOMS}
          value={room}
          onChange={(next) => {
            setRoom(next);
            setAmount(50);
          }}
          ariaLabel="Choose room for before and after comparison"
        />

        <SquashToggle
          checked={isAfter}
          onChange={(showAfter) => setAmount(showAfter ? 100 : 0)}
          offLabel="Before"
          onLabel="After"
          ariaLabel={`Toggle ${room} between before and after`}
        />
      </div>

      <div
        role="tabpanel"
        aria-label={`${room} before and after comparison`}
        className="relative mt-6 aspect-[1.25] w-full overflow-hidden rounded-[24px] border border-[#E3DBD0] bg-[#DDD4C7] shadow-[0_24px_60px_-30px_rgba(36,28,22,0.35)] sm:aspect-[1.85]"
      >
        <div className="absolute inset-0">
          <SkeletonImage
            key={`after-${file}`}
            file={`comparison-${file}-after.webp`}
            sizes="(max-width: 760px) 94vw, 88vw"
            alt={`Completed ${room.toLowerCase()} interior concept`}
            className="h-full w-full object-cover"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - amount}% 0 0)` }}
        >
          <SkeletonImage
            key={`before-${file}`}
            file={`comparison-${file}-before.webp`}
            sizes="(max-width: 760px) 94vw, 88vw"
            alt={`Empty ${room.toLowerCase()} before interior work`}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute top-4 left-4 z-10 rounded-full bg-[#241C16]/75 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#FAF7F2] uppercase backdrop-blur-md sm:top-5 sm:left-5">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 z-10 rounded-full bg-[#C49E65]/90 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#1C150F] uppercase backdrop-blur-md sm:top-5 sm:right-5">
          After
        </span>

        <div
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-[#FAF7F2] shadow-[0_0_12px_rgba(0,0,0,0.35)]"
          style={{ left: `${amount}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FAF7F2] bg-[#B08D57] text-[#1C150F] shadow-xl sm:h-14 sm:w-14">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>

        <Slider
          className="comparison-slider"
          value={[amount]}
          onValueChange={(value) => setAmount(value[0])}
          min={0}
          max={100}
          step={1}
          aria-label={`${room} before and after comparison slider`}
        />
      </div>

      <div className="mt-4 flex flex-col items-center justify-between gap-2 text-[12px] text-[#6B5E52] sm:flex-row">
        <span>Drag left or right, or use the Before / After switch</span>
        <span>Illustrative design concepts · Not completed client project photographs</span>
      </div>
    </section>
  );
}
