"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type DrawSurfaceProps = {
  children: ReactNode;
  className?: string;
};

/** Oldest lines drop off so the canvas never fills up. */
const MAX_LINES = 12;

/**
 * Lets a mouse user drag to draw marker lines behind the content. Touch input
 * is ignored so that swiping still scrolls the page.
 */
export function DrawSurface({ children, className }: DrawSurfaceProps) {
  const [lines, setLines] = useState<string[]>([]);
  const drawing = useRef(false);

  const pointAt = (event: PointerEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return `${Math.round(event.clientX - box.left)} ${Math.round(event.clientY - box.top)}`;
  };

  const start = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    // Leave clicks on links and buttons alone.
    if ((event.target as Element).closest("a, button")) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    const point = pointAt(event);
    setLines((all) => [...all.slice(1 - MAX_LINES), `M ${point} L ${point}`]);
  };

  const move = (event: PointerEvent<HTMLElement>) => {
    if (!drawing.current) return;
    const point = pointAt(event);
    setLines((all) => [...all.slice(0, -1), `${all[all.length - 1]} L ${point}`]);
  };

  const stop = () => {
    drawing.current = false;
  };

  return (
    <section
      className={cn("select-none lg:cursor-crosshair", className)}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-0 h-full w-full text-marker"
        fill="none"
        stroke="currentColor"
        strokeWidth={22}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {lines.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </svg>
      {children}
    </section>
  );
}
