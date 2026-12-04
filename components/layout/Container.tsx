import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
};

export function Container({ children, as: Comp = "div", className }: ContainerProps) {
  return (
    <Comp className={cn("mx-auto w-full max-w-site px-gutter", className)}>
      {children}
    </Comp>
  );
}
