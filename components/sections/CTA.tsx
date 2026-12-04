import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button } from "@/components/ui";

type CTAProps = {
  title: string;
  emphasis?: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
};

export function CTA({ title, emphasis, description, ctaLabel, ctaHref }: CTAProps) {
  return (
    <Section tone="ink">
      <div className="flex flex-col items-start gap-10">
        <TextReveal
          as="h2"
          text={title}
          emphasis={emphasis}
          className="max-w-3xl font-display text-display-l text-paper"
        />
        {description && (
          <Reveal as="p" delay={0.3} className="max-w-xl text-body-l text-paper/75">
            {description}
          </Reveal>
        )}
        <Reveal delay={0.4}>
          <Button href={ctaHref} variant="inverse">
            {ctaLabel}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}
