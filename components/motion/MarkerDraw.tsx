"use client";

import { animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { whenUnlocked } from "@/lib/access";

type MarkerDrawProps = {
  /** SVG path data, drawn one after another in this order. */
  strokes: readonly string[];
  viewBox: string;
  className?: string;
  /** Seconds the whole drawing takes. */
  duration?: number;
  delay?: number;
};

/** Pause while the pen travels between strokes, in path units. */
const LIFT = 140;

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * A marker pen writes the strokes in turn. Purely decorative. With reduced
 * motion the finished drawing is shown and the pen never appears.
 */
export function MarkerDraw({
  strokes,
  viewBox,
  className,
  duration = 3.2,
  delay = 0.35,
}: MarkerDrawProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const penRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const pen = penRef.current;
    if (!svg || !pen) return;

    const groups = Array.from(
      svg.querySelectorAll<SVGGElement>("[data-stroke]")
    );
    const guides = groups.map((g) => g.querySelector("path")!);

    let cursor = 0;
    const segments = guides.map((path, i) => {
      if (i > 0) cursor += LIFT;
      const length = path.getTotalLength();
      const segment = { start: cursor, length };
      cursor += length;
      return segment;
    });
    const total = cursor;

    const setStroke = (i: number, progress: number) => {
      const group = groups[i]!;
      group.style.visibility = progress > 0 ? "visible" : "hidden";
      group.querySelectorAll("path").forEach((p) => {
        p.style.strokeDashoffset = String(1 - progress);
      });
    };

    const movePen = (x: number, y: number) => {
      pen.setAttribute("transform", `translate(${x} ${y})`);
    };

    const render = (distance: number) => {
      segments.forEach((segment, i) => {
        const local = (distance - segment.start) / segment.length;
        const progress = smooth(Math.min(1, Math.max(0, local)));
        setStroke(i, progress);

        if (local >= 0 && local <= 1) {
          const point = guides[i]!.getPointAtLength(progress * segment.length);
          movePen(point.x, point.y);
          return;
        }

        // Pen in the air, travelling to the next stroke.
        const next = segments[i + 1];
        const end = segment.start + segment.length;
        if (next && distance > end && distance < next.start) {
          const t = smooth((distance - end) / (next.start - end));
          const from = guides[i]!.getPointAtLength(segment.length);
          const to = guides[i + 1]!.getPointAtLength(0);
          movePen(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
        }
      });
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      render(total);
      pen.style.opacity = "0";
      return;
    }

    render(0);
    let controls: ReturnType<typeof animate> | undefined;
    // Behind the PIN screen, wait until the site is revealed to start writing.
    const stopWaiting = whenUnlocked(() => {
      controls = animate(0, total, {
        duration,
        delay,
        ease: "linear",
        onPlay: () => {
          pen.style.opacity = "1";
        },
        onUpdate: render,
        onComplete: () => {
          pen.style.opacity = "0";
        },
      });
    });

    return () => {
      stopWaiting();
      controls?.stop();
    };
  }, [strokes, duration, delay]);

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
      overflow="visible"
    >
      {strokes.map((d) => (
        <g
          key={d}
          data-stroke=""
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ visibility: "hidden" }}
        >
          <path d={d} pathLength={1} strokeDasharray="1 2" strokeWidth={44} />
          {/* A second, offset pass gives the ragged edge of a real marker. */}
          <path
            d={d}
            pathLength={1}
            strokeDasharray="1 2"
            strokeWidth={16}
            transform="translate(13 11)"
            opacity={0.65}
          />
        </g>
      ))}
      <g
        ref={penRef}
        className="transition-opacity duration-300"
        style={{ opacity: 0 }}
      >
        <g transform="rotate(38)" className="text-ink" fill="currentColor">
          <path d="M0 0 L-11 -26 L11 -26 Z" />
          <rect x={-17} y={-62} width={34} height={34} />
          <rect x={-24} y={-205} width={48} height={140} rx={8} />
          <rect x={-24} y={-250} width={48} height={40} rx={8} />
        </g>
      </g>
    </svg>
  );
}
