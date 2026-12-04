"use client";

import { motion, useInView } from "framer-motion";
import Image, { type ImageProps } from "next/image";
import { useRef } from "react";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ImageRevealProps = ImageProps & {
  containerClassName?: string;
  delay?: number;
};

/**
 * The site's signature element — the frame reveal. Masks open from the
 * bottom edge (clip-path inset) while the image scales down into place.
 * Use everywhere an image appears; nowhere else.
 *
 * inView is measured on a plain, unclipped/untransformed wrapper — an
 * element can't reliably observe its own visibility via `whileInView` once
 * a clip-path/transform is applied to itself, so this drives the animated
 * inner layers via `animate` instead.
 */
export function ImageReveal({
  containerClassName,
  className,
  delay = 0,
  alt,
  ...imgProps
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden rounded-2xl", containerClassName)}
    >
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={isInView ? { clipPath: "inset(0% 0% 0% 0%)" } : undefined}
        transition={{ duration: dur.slow, ease, delay }}
      >
        <motion.div
          className="relative h-full w-full"
          initial={{ scale: 1.08 }}
          animate={isInView ? { scale: 1 } : undefined}
          transition={{ duration: dur.slow, ease, delay }}
        >
          <Image
            alt={alt}
            className={cn("h-full w-full object-cover", className)}
            {...imgProps}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
