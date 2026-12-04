import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  dark?: boolean;
};

export function Eyebrow({ children, as: Comp = "p", className, dark = false }: EyebrowProps) {
  return (
    <Comp
      className={cn(
        "flex items-center gap-2.5 font-sans text-eyebrow font-medium uppercase text-ash",
        dark && "text-hairline",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-[3px] w-[3px] bg-ash", dark && "bg-hairline")}
      />
      {children}
    </Comp>
  );
}
