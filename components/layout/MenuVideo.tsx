"use client";

import { useEffect, useRef } from "react";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** A soft-focus crowd behind the site menu's frosted glass, printed in two
 * tones: people in soft orange on white. Decorative and silent. With reduced
 * motion it holds on its first frame. */
export function MenuVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate overflow-hidden">
      <video
        ref={ref}
        poster={`${base}/videos/menu-crowd-poster.jpg`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-[6px] brightness-[1.3] contrast-[1.9] grayscale"
      >
        <source src={`${base}/videos/menu-crowd.webm`} type="video/webm" />
        <source src={`${base}/videos/menu-crowd.mp4`} type="video/mp4" />
      </video>
      {/* Screen blending turns the dark parts (the people) orange, light parts white. */}
      <div className="absolute inset-0 bg-marker mix-blend-screen" />
      {/* A light frost over the top. */}
      <div className="absolute inset-0 bg-paper/25" />
    </div>
  );
}
