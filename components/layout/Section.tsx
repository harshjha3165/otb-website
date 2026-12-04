import type { ElementType, ReactNode } from "react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";

const toneStyles = {
  paper: "bg-paper text-ink",
  chalk: "bg-chalk text-ink",
  ink: "bg-ink text-paper",
} as const;

type SectionProps = {
  children: ReactNode;
  as?: ElementType;
  tone?: keyof typeof toneStyles;
  id?: string;
  className?: string;
  containerClassName?: string;
  /** Skip the Container wrapper — for full-bleed media inside the section. */
  bleed?: boolean;
};

export function Section({
  children,
  as: Comp = "section",
  tone = "paper",
  id,
  className,
  containerClassName,
  bleed = false,
}: SectionProps) {
  return (
    <Comp
      id={id}
      data-nav-theme={tone === "ink" ? "dark" : undefined}
      className={cn("py-section-y", toneStyles[tone], className)}
    >
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </Comp>
  );
}
