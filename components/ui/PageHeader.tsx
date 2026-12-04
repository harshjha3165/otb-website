import { Reveal } from "@/components/motion";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  emphasis?: string;
  description?: string;
  className?: string;
};

export function PageHeader({
  eyebrow,
  title,
  emphasis,
  description,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <TextReveal
        as="h1"
        text={title}
        emphasis={emphasis}
        delay={0.1}
        className={cn(
          "font-display text-display-l text-ink",
          eyebrow && "mt-5"
        )}
      />
      {description && (
        <Reveal as="p" delay={0.35} className="mt-6 max-w-measure text-body-l text-ash">
          {description}
        </Reveal>
      )}
    </header>
  );
}
