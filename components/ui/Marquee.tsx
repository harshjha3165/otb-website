import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  className?: string;
};

/** Infinite horizontal scroll. Pauses on hover, sits still under
 * prefers-reduced-motion (motion-reduce: variant, no JS needed). */
export function Marquee({ children, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]",
        className
      )}
    >
      <div className="flex shrink-0 animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="flex shrink-0 animate-marquee motion-reduce:animate-none group-hover:[animation-play-state:paused]"
      >
        {children}
      </div>
    </div>
  );
}
