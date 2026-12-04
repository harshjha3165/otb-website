"use client";

import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { dur, ease, reveal, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tags = {
  div: motion.div,
  span: motion.span,
  section: motion.section,
  li: motion.li,
  ul: motion.ul,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  form: motion.form,
} as const;

type RevealProps = {
  children: ReactNode;
  as?: keyof typeof tags;
  className?: string;
  delay?: number;
  duration?: number;
};

export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  duration = dur.base,
}: RevealProps) {
  const MotionComp = tags[as];
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, viewport);

  return (
    <MotionComp
      // tags[as] is a union of differently-typed motion components, so its
      // ref prop type can't be narrowed to match a single HTMLElement ref.
      ref={ref as never}
      className={cn(className)}
      initial={reveal}
      animate={isInView ? { y: 0, opacity: 1 } : undefined}
      transition={{ duration, ease, delay }}
    >
      {children}
    </MotionComp>
  );
}
