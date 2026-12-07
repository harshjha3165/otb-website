"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export type MenuVideoName = "crowd" | "cubes";

/** How each clip sits behind the glass. */
const treatments: Record<MenuVideoName, { video: string; layers: string[] }> = {
  // A soft-focus crowd printed in two tones: people in soft orange on white.
  crowd: {
    video: "blur-[6px] brightness-[1.3] contrast-[1.9] grayscale",
    layers: [
      // Screen blending turns the dark parts (the people) orange, light parts white.
      "bg-marker mix-blend-screen",
      // A light frost over the top.
      "bg-paper/25",
    ],
  },
  // Tumbling orange and teal cubes behind dark, smoked glass.
  cubes: {
    video: "blur-[10px] saturate-[0.85]",
    layers: ["bg-ink/35"],
  },
};

/** Footage behind the site menu's frosted glass. Decorative and silent. With
 * reduced motion it holds on its first frame. */
export function MenuVideo({ name }: { name: MenuVideoName }) {
  const ref = useRef<HTMLVideoElement>(null);
  const treatment = treatments[name];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.pause();
  }, [name]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 isolate overflow-hidden">
      <video
        key={name}
        ref={ref}
        poster={`${base}/videos/menu-${name}-poster.jpg`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={cn("absolute inset-0 h-full w-full scale-110 object-cover", treatment.video)}
      >
        <source src={`${base}/videos/menu-${name}.webm`} type="video/webm" />
        <source src={`${base}/videos/menu-${name}.mp4`} type="video/mp4" />
      </video>
      {treatment.layers.map((layer) => (
        <div key={layer} className={cn("absolute inset-0", layer)} />
      ))}
    </div>
  );
}
