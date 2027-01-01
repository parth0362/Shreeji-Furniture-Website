"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageLoaderProps } from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { SafeReveal } from "@/components/SafeReveal";
import { SlidingTabBar } from "@/components/site/SlidingTabBar";
import {
  galleryCategories,
  galleryData,
  type GalleryCategory,
  type GalleryMedia,
} from "@/app/galleryData";
import { whatsappUrl } from "@/app/site-content";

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
      <div className="grid h-full min-h-[200px] w-full place-items-center bg-[#EFEAE1] p-6 text-sm text-[#6B5E52]" role="status">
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
            ? "h-full w-full object-contain"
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
  const [selection, setSelection] = useState<{ project: number; index: number } | null>(null);
  const [videoError, setVideoError] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const project = selection ? galleryData[selection.project] : null;
  const current = selection && project ? project.media[selection.index] : null;

  const cards = galleryData.flatMap((proj, projectIndex) => {
    if (filter === "Complete Home") {
      return [{ project: proj, projectIndex, media: proj.media[0], index: 0, complete: true }];
    }
    return proj.media
      .map((media, index) => ({ project: proj, projectIndex, media, index, complete: false }))
      .filter((card) => filter === "All" || card.media.category === filter);
  });

  function move(direction: number) {
    setVideoError(false);
    setSelection((s) =>
      s
        ? {
            ...s,
            index:
              (s.index + direction + galleryData[s.project].media.length) %
              galleryData[s.project].media.length,
          }
        : null
    );
  }

  useEffect(() => {
    window.dispatchEvent(new Event("gallery-layout"));
  }, [filter]);

  return (
    <section id="projects" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SafeReveal>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A7844] uppercase">
            Design Gallery
          </p>
          <h2 className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#241C16]">
            Spaces we&apos;ve <em className="font-normal italic text-[#8F6D39]">envisioned.</em>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#6B5E52]">
            Browse furniture and interior inspiration across living rooms, bedrooms, modular
            kitchens, wardrobes, TV units, and complete homes.
          </p>
        </SafeReveal>

        <p className="text-[12.5px] leading-relaxed text-[#6B5E52] md:text-right">
          Illustrative design concepts
          <br />
          <span className="text-[#8C7E71]">Not completed client project photographs</span>
        </p>
      </div>

      <div className="mt-8">
        <SlidingTabBar
          items={galleryCategories}
          value={filter}
          onChange={setFilter}
          ariaLabel="Filter gallery by room"
        />
      </div>

      <p className="mt-4 text-[13px] text-[#6B5E52]" role="status">
        Showing {cards.length} {filter === "Complete Home" ? "project collections" : "spaces"} ·{" "}
        {filter === "All" ? "Every room, considered" : filter}
      </p>

      <div
        key={filter}
        role="tabpanel"
        aria-label={`${filter} gallery items`}
        data-reveal-group
        className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {cards.map(({ project: proj, projectIndex, media, index, complete }, position) => (
          <button
            key={`${proj.id}-${index}`}
            type="button"
            data-reveal-item
            data-velocity-tilt
            aria-label={`View ${complete ? proj.title : media.title} — ${proj.location}`}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setVideoError(false);
              setSelection({ project: projectIndex, index });
            }}
            className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E3DBD0] bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C4A574] hover:shadow-[0_20px_45px_-28px_rgba(36,28,22,0.35)]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EFEAE1]">
              <GalleryImage media={media} />
              <span className="absolute top-3 left-3 z-10 rounded-full bg-[#FAF7F2]/92 px-3 py-1 text-[10.5px] font-semibold tracking-[0.08em] text-[#241C16] uppercase shadow-sm backdrop-blur-sm">
                {complete ? "Complete Home" : media.category}
              </span>
              {media.type === "video" && (
                <span className="absolute right-3 bottom-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#241C16]/85 text-[#FAF7F2]">
                  <Play className="h-4 w-4 fill-current" />
                </span>
              )}
            </div>

            <div className="flex flex-1 items-start justify-between gap-3 p-5">
              <div>
                <p className="text-[11px] font-medium text-[#8F6D39]">
                  {String(position + 1).padStart(2, "0")} · {proj.location}
                </p>
                <h3 className="mt-1 font-serif text-[23px] leading-snug font-medium text-[#241C16]">
                  {complete ? proj.title : media.title}
                </h3>
                <p className="mt-1 text-[12.5px] text-[#6B5E52]">
                  {proj.title} · {proj.media.length} views
                </p>
              </div>
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E3DBD0] bg-[#FAF7F2] text-[#241C16] transition-colors group-hover:border-[#241C16] group-hover:bg-[#241C16] group-hover:text-[#FAF7F2]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <Dialog
        open={!!selection}
        onOpenChange={(open) => {
          if (!open) setSelection(null);
        }}
      >
        <DialogContent
          data-lenis-prevent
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
          className="flex h-[100dvh] w-screen max-w-none flex-col gap-4 overflow-auto rounded-none border-0 bg-[#1B140F] p-5 text-[#FAF7F2] sm:p-8"
        >
          {project && current && selection && (
            <>
              <div className="flex items-start justify-between gap-4 pr-10">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D4B17C] uppercase">
                    {project.location}
                    {project.concept ? " · Design Concept" : ""}
                  </p>
                  <DialogTitle className="mt-1 font-serif text-2xl font-medium text-[#FAF7F2] sm:text-3xl">
                    {project.title}
                  </DialogTitle>
                </div>
                <span className="shrink-0 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-[0.12em] text-[#E5CFA6]" aria-live="polite">
                  {String(selection.index + 1).padStart(2, "0")} / {String(project.media.length).padStart(2, "0")}
                </span>
              </div>

              <div
                className="relative flex min-h-[260px] flex-1 touch-pan-y items-center justify-center"
                onTouchStart={(event) => {
                  if (current.type === "video") return;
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
                <div className="absolute inset-0 flex items-center justify-center">
                  {current.type === "video" ? (
                    videoError ? (
                      <p role="status" className="text-sm text-[#E5CFA6]">
                        The video could not load. Please check your connection and try again.
                      </p>
                    ) : (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={current.poster}
                        onError={() => setVideoError(true)}
                        className="h-full w-full rounded-xl object-contain"
                      >
                        <source src={current.src} />
                        Your browser does not support video playback.
                      </video>
                    )
                  ) : (
                    <GalleryImage media={current} full />
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous project photo"
                  className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#1B140F]/80 text-[#FAF7F2] backdrop-blur-md transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next project photo"
                  className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#1B140F]/80 text-[#FAF7F2] backdrop-blur-md transition-colors hover:bg-[#B08D57] hover:text-[#1C150F]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-[16px] font-medium text-[#FAF7F2]">{current.title}</p>
                  <DialogDescription className="mt-0.5 text-[12.5px] text-[#C9BDAE]">
                    {project.concept
                      ? "Illustrative design imagery, not a completed Shreeji Furniture project."
                      : current.alt}
                  </DialogDescription>
                </div>
                <a
                  href={whatsappUrl(
                    `Hello Shreeji Furniture, I would like to discuss a space like ${project.title}: ${current.title}.`
                  )}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#C49E65] px-5 py-2.5 text-[13px] font-semibold text-[#1C150F] transition-colors hover:bg-[#D4B17C]"
                >
                  <span>Discuss on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div
                className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
                aria-label="Project media"
              >
                {project.media.map((item, idx) => (
                  <button
                    key={`${item.src}-${idx}`}
                    type="button"
                    aria-label={`Show ${item.title}`}
                    aria-pressed={selection.index === idx}
                    onClick={() => {
                      setVideoError(false);
                      setSelection({ ...selection, index: idx });
                    }}
                    className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                      selection.index === idx
                        ? "border-[#C49E65] bg-[#C49E65] text-[#1C150F]"
                        : "border-white/15 bg-white/5 text-[#D8CEC0] hover:border-white/35"
                    }`}
                  >
                    {item.type === "video" && <Play className="h-3.5 w-3.5" />}
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>{item.title}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
