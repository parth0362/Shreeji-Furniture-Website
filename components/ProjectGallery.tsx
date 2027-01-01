"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Images, Play, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SafeReveal } from "@/components/SafeReveal";
import { SlidingTabBar } from "@/components/site/SlidingTabBar";
import {
  galleryCategories,
  galleryData,
  type GalleryCategory,
  type GalleryMedia,
  type GalleryProject,
} from "@/app/galleryData";
import { whatsappUrl } from "@/app/site-content";

const INITIAL_ALL_COUNT = 9;

type RoomCategory = Exclude<GalleryCategory, "All" | "Complete Home">;

const ROOM_ORDER: readonly RoomCategory[] = [
  "Living Room",
  "TV Units",
  "Modular Kitchen",
  "Wardrobes",
  "Bedroom",
  "Dining",
  "Bathroom",
];

type GalleryEntry = {
  project: GalleryProject;
  projectIndex: number;
  media: GalleryMedia;
  index: number;
  complete: boolean;
};

type LightboxScope = RoomCategory | "All Rooms" | "This Home";

function galleryLoader({ src, width }: ImageLoaderProps) {
  const target = [320, 640, 1024, 1440, 1672].find((w) => w >= width) ?? 1672;
  return src.replace(/\.webp$/, `-${target}.webp`);
}

function GalleryImage({ media, full = false }: { media: GalleryMedia; full?: boolean }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const src = media.type === "video" ? media.poster! : media.src;

  useEffect(() => {
    const img = wrapperRef.current?.querySelector("img");
    if (img && img.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        className="grid h-full min-h-[200px] w-full place-items-center bg-[#EFEAE1] p-6 text-sm text-[#6B5E52]"
        role="status"
      >
        This image could not load. Please try again.
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className="relative h-full w-full overflow-hidden">
      {!loaded && !full && (
        <div aria-hidden="true" className="ds-skeleton absolute inset-0 z-[1]" />
      )}
      <Image
        src={src}
        alt={media.alt}
        width={media.width ?? 1672}
        height={media.height ?? 941}
        loader={media.responsive ? galleryLoader : undefined}
        unoptimized={!media.responsive}
        sizes={full ? "100vw" : "(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"}
        loading={full ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          setFailed(true);
          setLoaded(true);
        }}
        className={`${
          full
            ? "h-full w-full object-contain sm:object-cover"
            : "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        } transition-opacity duration-[250ms] ease-out motion-reduce:transition-none ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

export function ProjectGallery() {
  const [filter, setFilter] = useState<GalleryCategory>("All");
  const [showAll, setShowAll] = useState(false);
  const [selection, setSelection] = useState<{
    entry: GalleryEntry;
    scope: LightboxScope;
  } | null>(null);
  const [videoError, setVideoError] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const scopeRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const flatAllEntries = useMemo<GalleryEntry[]>(
    () =>
      galleryData.flatMap((proj, projectIndex) =>
        proj.media.map((media, index) => ({
          project: proj,
          projectIndex,
          media,
          index,
          complete: false,
        }))
      ),
    []
  );

  const allCards = useMemo<GalleryEntry[]>(() => {
    if (filter === "Complete Home") {
      return galleryData.map((proj, projectIndex) => ({
        project: proj,
        projectIndex,
        media: proj.media[0],
        index: 0,
        complete: true,
      }));
    }
    return flatAllEntries.filter((card) => filter === "All" || card.media.category === filter);
  }, [filter, flatAllEntries]);

  const visibleCards =
    filter === "All" && !showAll ? allCards.slice(0, INITIAL_ALL_COUNT) : allCards;
  const hasMore = filter === "All" && allCards.length > INITIAL_ALL_COUNT;

  const activePlaylist = useMemo<GalleryEntry[]>(() => {
    if (!selection) return [];
    if (selection.scope === "All Rooms") return flatAllEntries;
    if (selection.scope === "This Home") {
      return flatAllEntries.filter((e) => e.projectIndex === selection.entry.projectIndex);
    }
    return flatAllEntries.filter((e) => e.media.category === selection.scope);
  }, [selection, flatAllEntries]);

  const activePos = selection
    ? Math.max(
        0,
        activePlaylist.findIndex(
          (e) =>
            e.projectIndex === selection.entry.projectIndex && e.index === selection.entry.index
        )
      )
    : 0;

  const currentItem = selection ? activePlaylist[activePos] ?? selection.entry : null;

  function openCard(entry: GalleryEntry, trigger: HTMLButtonElement) {
    opener.current = trigger;
    setVideoError(false);
    const scope: LightboxScope =
      filter === "Complete Home"
        ? "This Home"
        : filter === "All"
          ? "All Rooms"
          : entry.media.category;
    setSelection({ entry, scope });
  }

  function switchScope(nextScope: LightboxScope) {
    if (!selection) return;
    setVideoError(false);
    if (nextScope === "All Rooms") {
      setSelection({ entry: currentItem ?? selection.entry, scope: "All Rooms" });
      return;
    }
    if (nextScope === "This Home") {
      setSelection({ entry: currentItem ?? selection.entry, scope: "This Home" });
      return;
    }
    const matching = flatAllEntries.filter((e) => e.media.category === nextScope);
    if (matching.length) {
      setSelection({ entry: matching[0], scope: nextScope });
    }
  }

  function move(direction: number) {
    if (!activePlaylist.length) return;
    setVideoError(false);
    const nextPos = (activePos + direction + activePlaylist.length) % activePlaylist.length;
    setSelection((s) => (s ? { ...s, entry: activePlaylist[nextPos] } : null));
  }

  function handleFilterChange(next: GalleryCategory) {
    setFilter(next);
    if (next !== "All") setShowAll(false);
  }

  // Preload previous, current & next photos in a persistent layered stack so transitions are silky smooth
  const stageIndexes = useMemo<number[]>(() => {
    const len = activePlaylist.length;
    if (!len) return [];
    const set = new Set<number>([
      (activePos - 1 + len) % len,
      activePos,
      (activePos + 1) % len,
    ]);
    return [...set];
  }, [activePlaylist.length, activePos]);

  useEffect(() => {
    window.dispatchEvent(new Event("gallery-layout"));
  }, [filter, showAll]);

  // Keep the active bottom thumbnail automatically scrolled into view as the user flips photos
  useEffect(() => {
    if (!selection) return;
    const frame = requestAnimationFrame(() => {
      thumbRefs.current[activePos]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      scopeRefs.current[selection.scope]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [activePos, selection]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SafeReveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Design Gallery
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
            Spaces we&apos;ve <em className="font-normal italic text-[#8F6D39]">envisioned.</em>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#6B5E52]">
            Explore interior concepts across every room — tap any design to open the full-screen
            gallery and browse all categories inside.
          </p>
        </SafeReveal>

        <div className="text-[12.5px] leading-relaxed text-[#6B5E52] md:text-right">
          <p className="inline-flex items-center gap-2 font-medium text-[#241C16] md:justify-end">
            <Images className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
            <span className="tabular-nums">
              {flatAllEntries.length} unique interior designs
            </span>
          </p>
          <p className="mt-0.5 text-[#8C7E71]">
            Curated room inspirations · Custom-built to your home
          </p>
        </div>
      </div>

      <div className="mt-8">
        <SlidingTabBar
          items={galleryCategories}
          value={filter}
          onChange={handleFilterChange}
          ariaLabel="Filter gallery by room"
        />
      </div>

      <p className="mt-4 text-[13px] text-[#6B5E52] tabular-nums" role="status">
        Showing {visibleCards.length} of {allCards.length}{" "}
        {filter === "Complete Home" ? "project collections" : "designs"} ·{" "}
        {filter === "All" ? "Every room, considered" : filter}
      </p>

      {/* Clean compact 3-column grid */}
      <div
        key={`${filter}-${showAll}`}
        role="tabpanel"
        aria-label={`${filter} gallery items`}
        data-reveal-group
        className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleCards.map((entry, position) => {
          const { project: proj, media, index, complete } = entry;
          const roomCount = flatAllEntries.filter(
            (e) => e.media.category === media.category
          ).length;

          return (
            <button
              key={`${proj.id}-${index}`}
              type="button"
              data-reveal-item
              data-velocity-tilt
              aria-label={`View ${complete ? proj.title : media.title} — ${proj.location}`}
              onClick={(event) => openCard(entry, event.currentTarget)}
              className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3DBD0] bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C4A574] hover:shadow-[0_20px_45px_-28px_rgba(36,28,22,0.35)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEAE1]">
                <GalleryImage media={media} />
                <span className="liquid-glass-dark absolute top-3 left-3 z-10 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-[0.1em] text-[#FAF7F2] uppercase">
                  {complete ? "Complete Home" : media.category}
                </span>
                <span className="liquid-brass-btn absolute top-3 right-3 z-10 rounded-full px-3 py-1 text-[10px] font-semibold text-[#1C150F] tabular-nums">
                  {complete
                    ? `${proj.media.length} ${proj.media.length === 1 ? "photo" : "photos"}`
                    : `${roomCount} designs`}
                </span>
                {media.type === "video" && (
                  <span className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#241C16]/85 text-[#FAF7F2]">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                )}
              </div>

              <div className="flex flex-1 items-start justify-between gap-3 p-5">
                <div>
                  <p className="text-[11px] font-medium text-[#8F6D39] tabular-nums">
                    {String(position + 1).padStart(2, "0")} · {proj.location}
                  </p>
                  <h3 className="mt-1 font-serif text-[23px] leading-snug font-medium text-[#241C16]">
                    {complete ? proj.title : media.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[#6B5E52] tabular-nums">
                    {complete
                      ? `${proj.media.length} ${proj.media.length === 1 ? "photo" : "photos"} in collection`
                      : `From ${proj.title}`}
                  </p>
                </div>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E3DBD0] bg-[#FAF7F2] text-[#241C16] transition-colors group-hover:border-[#241C16] group-hover:bg-[#241C16] group-hover:text-[#FAF7F2]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="liquid-glass-light-scrolled inline-flex min-h-[50px] items-center gap-2.5 rounded-full border px-8 py-3 text-[13.5px] font-semibold text-[#241C16] transition-all hover:-translate-y-0.5 hover:border-[#B08D57]"
          >
            <Images className="h-4 w-4 text-[#9A7844]" aria-hidden="true" />
            <span className="tabular-nums">
              {showAll ? "Show fewer designs" : `View all ${allCards.length} designs`}
            </span>
          </button>
        </div>
      )}

      {/* Full-Screen Cinema Popup with ALL Categories Scrollable Inside */}
      <Dialog
        open={!!selection}
        onOpenChange={(open) => {
          if (!open) setSelection(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            opener.current?.focus();
          }}
          onKeyDown={(event) => {
            if (event.target instanceof HTMLVideoElement) return;
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
          }}
          className="!fixed !inset-0 !top-0 !left-0 !flex !h-[100dvh] !w-screen !max-w-none !translate-x-0 !translate-y-0 flex-col gap-3 overflow-hidden rounded-none border-0 bg-[#140F0B]/95 p-4 text-[#FAF7F2] backdrop-blur-2xl sm:gap-4 sm:px-8 sm:py-5 lg:px-12"
        >
          {selection && currentItem && (
            <>
              {/* Header row */}
              <div className="mx-auto flex w-full max-w-[1440px] shrink-0 items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[10.5px] font-semibold tracking-[0.2em] text-[#D4B17C] uppercase">
                    {selection.scope === "This Home"
                      ? `${currentItem.project.title} · Complete Home`
                      : selection.scope === "All Rooms"
                        ? "Complete Gallery · All Categories"
                        : `${selection.scope} Collection`}
                  </p>
                  <DialogTitle className="mt-0.5 truncate font-serif text-2xl font-normal text-[#FAF7F2] sm:text-3xl">
                    {currentItem.media.title}
                  </DialogTitle>
                </div>

                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
                  <span
                    className="liquid-glass-dark rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-[0.12em] text-[#E5CFA6] tabular-nums"
                    aria-live="polite"
                  >
                    {String(activePos + 1).padStart(2, "0")} /{" "}
                    {String(activePlaylist.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelection(null)}
                    aria-label="Close gallery viewer"
                    className="liquid-glass-dark flex h-10 w-10 items-center justify-center rounded-full border text-[#FAF7F2] transition-colors hover:bg-[#FAF7F2] hover:text-[#1C150F]"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Scrollable ALL-Categories Bar Right Inside the Popup */}
              <div
                className="no-scrollbar mx-auto flex w-full max-w-[1440px] shrink-0 items-center gap-2 overflow-x-auto pb-0.5"
                role="tablist"
                aria-label="Browse gallery categories"
              >
                {(["All Rooms", ...ROOM_ORDER, "This Home"] as LightboxScope[]).map((scope) => {
                  const count =
                    scope === "All Rooms"
                      ? flatAllEntries.length
                      : scope === "This Home"
                        ? flatAllEntries.filter(
                            (e) => e.projectIndex === currentItem.projectIndex
                          ).length
                        : flatAllEntries.filter((e) => e.media.category === scope).length;
                  const active = selection.scope === scope;
                  return (
                    <button
                      key={scope}
                      ref={(el) => {
                        scopeRefs.current[scope] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchScope(scope)}
                      className={`shrink-0 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium whitespace-nowrap transition-all tabular-nums ${
                        active
                          ? "liquid-brass-btn border-transparent text-[#1C150F]"
                          : "border-white/15 bg-white/5 text-[#D8CEC0] hover:border-white/35 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {scope} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Full-size cinema photo stage */}
              <div
                className="relative mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 touch-pan-y items-center justify-center"
                onTouchStart={(event) => {
                  if (currentItem.media.type === "video") return;
                  touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
                }}
                onTouchEnd={(event) => {
                  if (!touch.current) return;
                  const dx = event.changedTouches[0].clientX - touch.current.x;
                  const dy = event.changedTouches[0].clientY - touch.current.y;
                  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
                  touch.current = null;
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0F0B08] shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)]">
                  {stageIndexes.map((idx) => {
                    const slide = activePlaylist[idx];
                    if (!slide) return null;
                    const isActive = idx === activePos;
                    return (
                      <div
                        key={`${slide.project.id}-${slide.index}`}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 will-change-[opacity,transform] transition-[opacity,transform] duration-[560ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isActive
                            ? "z-[2] scale-100 opacity-100"
                            : "pointer-events-none z-[1] scale-[1.03] opacity-0"
                        }`}
                      >
                        {slide.media.type === "video" ? (
                          isActive && videoError ? (
                            <p
                              role="status"
                              className="grid h-full place-items-center text-sm text-[#E5CFA6]"
                            >
                              The video could not load. Please check your connection and try again.
                            </p>
                          ) : isActive ? (
                            <video
                              controls
                              playsInline
                              preload="metadata"
                              poster={slide.media.poster}
                              onError={() => setVideoError(true)}
                              className="h-full w-full object-contain"
                            >
                              <source src={slide.media.src} />
                              Your browser does not support video playback.
                            </video>
                          ) : null
                        ) : (
                          <GalleryImage media={slide.media} full />
                        )}
                      </div>
                    );
                  })}
                </div>

                {activePlaylist.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => move(-1)}
                      aria-label="Previous design"
                      className="liquid-glass-dark absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border text-[#FAF7F2] transition-all hover:scale-105 hover:bg-[#C49E65] hover:text-[#1C150F] sm:left-5 sm:h-12 sm:w-12"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => move(1)}
                      aria-label="Next design"
                      className="liquid-glass-dark absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border text-[#FAF7F2] transition-all hover:scale-105 hover:bg-[#C49E65] hover:text-[#1C150F] sm:right-5 sm:h-12 sm:w-12"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Bottom bar + scrollable photo thumbnail strip */}
              <div className="mx-auto flex w-full max-w-[1440px] shrink-0 flex-col gap-2.5">
                <div className="flex flex-col items-start justify-between gap-2.5 sm:flex-row sm:items-center">
                  <DialogDescription className="text-[12px] text-[#BEB2A3]">
                    {currentItem.media.category} · {currentItem.project.title} (
                    {currentItem.project.location})
                  </DialogDescription>

                  <a
                    href={whatsappUrl(
                      `Hello Shreeji Furniture, I would like to discuss a design like "${currentItem.media.title}" (${currentItem.media.category}).`
                    )}
                    className="liquid-brass-btn inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-2 text-[13px] font-semibold text-[#1C150F] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Discuss on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <div
                  className="no-scrollbar flex justify-start gap-2 overflow-x-auto scroll-smooth pb-1"
                  aria-label="Scrollable thumbnails"
                >
                  {activePlaylist.map((item, idx) => {
                    const thumbSrc =
                      item.media.type === "video" ? item.media.poster! : item.media.src;
                    const active = idx === activePos;
                    return (
                      <button
                        key={`${item.project.id}-${item.index}`}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        aria-label={`Show ${item.media.title}`}
                        aria-pressed={active}
                        onClick={() => {
                          setVideoError(false);
                          setSelection({ entry: item, scope: selection.scope });
                        }}
                        className={`relative flex shrink-0 items-center gap-2 overflow-hidden rounded-xl border p-1 pr-3 text-left transition-all ${
                          active
                            ? "border-[#DEC08A] bg-[#DEC08A]/20 text-[#FAF7F2] shadow-[0_0_0_1px_rgba(222,192,138,0.4)]"
                            : "border-white/15 bg-white/5 text-[#C9BDAE] hover:border-white/35 hover:bg-white/10"
                        }`}
                      >
                        <span className="relative h-9 w-14 shrink-0 overflow-hidden rounded-lg bg-[#241C16]">
                          <Image
                            src={thumbSrc.replace(/\.webp$/, "-320.webp")}
                            alt=""
                            width={112}
                            height={72}
                            unoptimized
                            className="h-full w-full object-cover"
                          />
                        </span>
                        <span className="flex flex-col leading-tight">
                          <span className="text-[11.5px] font-medium whitespace-nowrap">
                            {item.media.title}
                          </span>
                          <span className="text-[10px] text-[#BEB2A3] whitespace-nowrap">
                            {item.media.category}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
