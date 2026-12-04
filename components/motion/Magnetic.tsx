"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const MAX_DISPLACEMENT = 6;

type MagneticProps = {
  children: ReactNode;
  className?: string;
};

export function Magnetic({ children, className }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  function isEligible() {
    if (prefersReducedMotion) return false;
    if (typeof window === "undefined") return false;
    if (window.innerWidth < 1024) return false;
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (!isEligible() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - rect.left - rect.width / 2;
    const relY = event.clientY - rect.top - rect.height / 2;
    x.set(Math.max(-MAX_DISPLACEMENT, Math.min(MAX_DISPLACEMENT, relX * 0.3)));
    y.set(Math.max(-MAX_DISPLACEMENT, Math.min(MAX_DISPLACEMENT, relY * 0.3)));
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
