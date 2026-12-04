"use client";

import { motion, useInView } from "framer-motion";
import { Fragment, useRef } from "react";
import { dur, ease, stagger } from "@/lib/motion";
import { cn } from "@/lib/utils";

const tags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

type TextRevealProps = {
  text: string;
  /** Exact word (or punctuation-stripped token) within `text` to render as
   * the italic serif emphasis word, per the brand's one-per-page signature. */
  emphasis?: string;
  as?: keyof typeof tags;
  className?: string;
  emphasisClassName?: string;
  delay?: number;
};

export function TextReveal({
  text,
  emphasis,
  as = "h2",
  className,
  emphasisClassName = "font-display italic",
  delay = 0,
}: TextRevealProps) {
  const Comp = tags[as];
  const words = text.split(" ");

  // Each word is masked by an overflow-hidden span and slides up from
  // beneath it. An IntersectionObserver on the (transformed, clipped) word
  // itself would never report as visible, since the ancestor mask clips it
  // out of view before the animation runs. So inView is measured on this
  // plain, unclipped wrapper instead, and drives every word via `animate`.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: 0.2 });

  return (
    <div ref={wrapperRef}>
      <Comp className={cn(className)}>
        {words.map((word, i) => {
          const isEmphasis =
            !!emphasis && word.replace(/[.,!?;:]/g, "") === emphasis;
          const wordDelay =
            delay + i * stagger + (isEmphasis ? stagger * 3 : 0);

          return (
            <Fragment key={`${word}-${i}`}>
              <span className="-mb-[0.17em] inline-block overflow-hidden align-top pb-[0.22em]">
                <motion.span
                  className={cn("inline-block", isEmphasis && emphasisClassName)}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={isInView ? { y: "0%", opacity: 1 } : undefined}
                  transition={{ duration: dur.base, ease, delay: wordDelay }}
                >
                  {word}
                </motion.span>
              </span>
              {i < words.length - 1 ? " " : ""}
            </Fragment>
          );
        })}
      </Comp>
    </div>
  );
}
