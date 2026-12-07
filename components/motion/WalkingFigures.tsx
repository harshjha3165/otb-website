"use client";

import { useEffect, useRef } from "react";

/** A shoe sole seen from below, heel on the left, toe on the right (100 x 40). */
const SOLE_PATH =
  "M4 20C4 9 13 4 27 5c11 1 17 4 27 4 13 0 20-5 31-4C95 6 97 13 97 20s-2 14-12 15c-11 1-18-4-31-4-10 0-16 3-27 4C13 36 4 31 4 20Z";

/** Seconds for one full gait cycle (two steps). */
const CYCLE = 0.95;
/** Share of the cycle a foot spends planted on the glass. */
const STANCE = 0.6;
const WALKERS = 3;

type Walker = {
  start: { x: number; y: number };
  dir: { x: number; y: number };
  /** Size factor: nearer walkers are larger. */
  scale: number;
  born: number;
  /** Distance after which the walker has left the screen. */
  span: number;
};

const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Seen from beneath a frosted glass floor: a planted foot presses sharp onto
 * the glass, the lifted foot and the legs above it blur away. Drawn on two
 * canvases, one blurred heavily (legs, body, lifted feet) and one barely
 * (planted soles). Decorative; not drawn at all under reduced motion.
 */
export function WalkingFigures() {
  const farRef = useRef<HTMLCanvasElement>(null);
  const nearRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const far = farRef.current;
    const near = nearRef.current;
    if (!far || !near) return;
    const farCtx = far.getContext("2d");
    const nearCtx = near.getContext("2d");
    if (!farCtx || !nearCtx) return;

    const sole = new Path2D(SOLE_PATH);
    // The colour comes from the marker token via the canvas's CSS colour.
    const rgb = getComputedStyle(near).color.match(/\d+/g)?.slice(0, 3).join(",") ?? "217,119,78";
    const colour = (alpha: number) => `rgba(${rgb},${alpha})`;

    let width = 0;
    let height = 0;
    let unit = 1;
    const FAR_SCALE = 0.35; // the far layer is blurred anyway, so draw it small
    const nearScale = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      unit = Math.min(width, height) / 100;
      far.width = Math.round(width * FAR_SCALE);
      far.height = Math.round(height * FAR_SCALE);
      near.width = Math.round(width * nearScale);
      near.height = Math.round(height * nearScale);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = (now: number, head = 0): Walker => {
      const angle = Math.random() * Math.PI * 2;
      const dir = { x: Math.cos(angle), y: Math.sin(angle) };
      const centre = {
        x: width * (0.25 + Math.random() * 0.5),
        y: height * (0.25 + Math.random() * 0.5),
      };
      const reach = Math.hypot(width, height) / 2 + 40 * unit;
      return {
        start: { x: centre.x - dir.x * reach, y: centre.y - dir.y * reach },
        dir,
        scale: 0.95 + Math.random() * 0.55,
        // A head start puts the first walkers already mid-screen.
        born: now - head,
        span: reach * 2,
      };
    };

    const start = performance.now() / 1000;
    const walkers = Array.from({ length: WALKERS }, (_, i) =>
      spawn(start, i === 0 ? 2.5 : i * 4.5)
    );

    const drawSole = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      angle: number,
      length: number,
      left: boolean,
      alpha: number
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(length / 100, (length / 100) * (left ? -1 : 1));
      ctx.translate(-50, -20);
      ctx.fillStyle = colour(alpha);
      ctx.fill(sole);
      ctx.restore();
    };

    let frame = 0;
    const draw = () => {
      const now = performance.now() / 1000;
      farCtx.setTransform(FAR_SCALE, 0, 0, FAR_SCALE, 0, 0);
      nearCtx.setTransform(nearScale, 0, 0, nearScale, 0, 0);
      farCtx.clearRect(0, 0, width, height);
      nearCtx.clearRect(0, 0, width, height);

      walkers.forEach((walker, index) => {
        const s = walker.scale * unit;
        const cycleLength = 38 * s; // ground covered per gait cycle (two steps)
        const time = now - walker.born;
        const side = { x: -walker.dir.y, y: walker.dir.x };
        const angle = Math.atan2(walker.dir.y, walker.dir.x);
        const soleLength = 15 * s;

        const feet = [0, 1].map((foot) => {
          const u = time / CYCLE + foot * 0.5;
          const step = Math.floor(u);
          const phase = u - step;
          const swing = phase < STANCE ? 0 : (phase - STANCE) / (1 - STANCE);
          // Each foot lands half a cycle ahead of the other, so they pass.
          const along = (step + smooth(swing) - foot * 0.5) * cycleLength;
          const offset = (foot === 0 ? -1 : 1) * 5 * s;
          return {
            x: walker.start.x + walker.dir.x * along + side.x * offset,
            y: walker.start.y + walker.dir.y * along + side.y * offset,
            lift: Math.sin(Math.PI * swing),
            left: foot === 0,
            along,
          };
        });

        // Seen from below, height above the glass pulls each part of the body
        // towards the middle of the view: hips, then shoulders, then the head.
        const hipAlong = (feet[0]!.along + feet[1]!.along) / 2 + 0.12 * cycleLength;
        const ground = {
          x: walker.start.x + walker.dir.x * hipAlong,
          y: walker.start.y + walker.dir.y * hipAlong,
        };
        const toCentre = { x: width / 2 - ground.x, y: height / 2 - ground.y };
        const distance = Math.max(1, Math.hypot(toCentre.x, toCentre.y));
        // Someone walking straight overhead looks compact; further out, tall.
        const rise = (above: number) => Math.min(0.5, (above * s) / distance);
        const up = (above: number, sideways = 0) => {
          const k = rise(above);
          return {
            x: ground.x + toCentre.x * k + side.x * sideways,
            y: ground.y + toCentre.y * k + side.y * sideways,
          };
        };
        const head = up(56);
        // Arms swing against the legs.
        const armSwing = Math.sin(((time / CYCLE) % 1) * Math.PI * 2) * 7 * s;

        const limb = (
          from: { x: number; y: number },
          to: { x: number; y: number },
          widthAtFrom: number,
          alphaFrom: number,
          alphaTo: number
        ) => {
          const gradient = farCtx.createLinearGradient(from.x, from.y, to.x, to.y);
          gradient.addColorStop(0, colour(alphaFrom));
          gradient.addColorStop(1, colour(alphaTo));
          farCtx.strokeStyle = gradient;
          farCtx.lineCap = "round";
          farCtx.lineWidth = widthAtFrom;
          farCtx.beginPath();
          farCtx.moveTo(from.x, from.y);
          farCtx.lineTo(to.x, to.y);
          farCtx.stroke();
        };

        // Torso: a soft, rounded column from hips to shoulders.
        limb(up(28), up(46), 13 * s, 0.17, 0.13);

        // Arms hang from the shoulders and swing forward and back.
        [-1, 1].forEach((sideSign, i) => {
          const from = up(45, sideSign * 7 * s);
          const swing = (i === 0 ? 1 : -1) * armSwing;
          const hand = {
            x: from.x - toCentre.x * rise(18) + walker.dir.x * swing + side.x * sideSign * 2 * s,
            y: from.y - toCentre.y * rise(18) + walker.dir.y * swing + side.y * sideSign * 2 * s,
          };
          limb(from, hand, 4 * s, 0.12, 0.16);
        });

        // Head.
        farCtx.fillStyle = colour(0.15);
        farCtx.beginPath();
        farCtx.arc(head.x, head.y, 6 * s, 0, Math.PI * 2);
        farCtx.fill();

        feet.forEach((foot) => {
          // Leg: strongest where it meets the foot, fading towards the hips.
          const hipSide = up(28, (foot.left ? -1 : 1) * 4 * s);
          limb(foot, hipSide, 7 * s, 0.5, 0.14);

          // A lifted foot blurs; a planted one is sharp against the glass.
          const pressed = Math.max(0, 1 - foot.lift * 3);
          if (pressed < 1) drawSole(farCtx, foot.x, foot.y, angle, soleLength * 1.1, foot.left, 0.7 * (1 - pressed));
          if (pressed > 0) drawSole(nearCtx, foot.x, foot.y, angle, soleLength, foot.left, 0.92 * pressed);
        });

        if (hipAlong > walker.span) walkers[index] = spawn(now);
      });

      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden"
    >
      <canvas ref={farRef} className="absolute inset-0 h-full w-full blur-[18px]" />
      <canvas ref={nearRef} className="absolute inset-0 h-full w-full text-marker blur-[1.5px]" />
      {/* A faint sheen across the glass. */}
      <div className="absolute inset-0 bg-gradient-to-br from-paper/50 via-transparent to-paper/25" />
    </div>
  );
}
