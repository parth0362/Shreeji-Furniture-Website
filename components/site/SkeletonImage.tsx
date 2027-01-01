"use client";

import { useEffect, useRef, useState } from "react";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";

interface SkeletonImageProps {
  file: string;
  alt: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
}

export function SkeletonImage({
  file,
  alt,
  sizes = "100vw",
  className = "",
  eager = false,
}: SkeletonImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = wrapperRef.current?.querySelector("img");
    if (img && img.complete) {
      if (img.naturalWidth > 0) setLoaded(true);
      else setFailed(true);
    }
  }, [file]);

  return (
    <div
      ref={wrapperRef}
      className="relative h-full w-full overflow-hidden bg-[#EFEAE1]"
      onLoadCapture={() => setLoaded(true)}
      onErrorCapture={() => {
        setFailed(true);
        setLoaded(true);
      }}
    >
      {!loaded && !failed && (
        <div aria-hidden="true" className="ds-skeleton absolute inset-0 z-[1]" />
      )}

      {failed ? (
        <div
          role="status"
          className="absolute inset-0 z-[2] grid place-items-center bg-[#EFEAE1] p-4 text-center text-sm text-[#6B5E52]"
        >
          Image unavailable right now.
        </div>
      ) : (
        <div
          className={`h-full w-full transition-opacity duration-[250ms] ease-out motion-reduce:transition-none ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <ResponsiveImage
            file={file}
            alt={alt}
            sizes={sizes}
            eager={eager}
            className={className}
          />
        </div>
      )}
    </div>
  );
}
