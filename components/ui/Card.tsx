import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
};

export function Card({ children, as: Comp = "div", className }: CardProps) {
  return (
    <Comp
      className={cn(
        "border border-hairline bg-paper p-8 md:p-10",
        className
      )}
    >
      {children}
    </Comp>
  );
}
