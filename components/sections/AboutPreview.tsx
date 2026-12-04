import { Section } from "@/components/layout";
import { ImageReveal, Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";

type AboutPreviewProps = {
  eyebrow: string;
  title: string;
  paragraph: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function AboutPreview({
  eyebrow,
  title,
  paragraph,
  image,
  imageAlt,
  ctaLabel,
  ctaHref,
}: AboutPreviewProps) {
  return (
    <Section tone="chalk">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ImageReveal
          src={image}
          alt={imageAlt}
          width={960}
          height={1200}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="aspect-[4/5] w-full object-cover"
        />
        <div className="flex flex-col justify-center">
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextReveal
            as="h2"
            text={title}
            delay={0.1}
            className="mt-5 font-display text-display-m text-ink"
          />
          <Reveal
            as="p"
            delay={0.3}
            className="mt-6 max-w-measure text-body-l text-ash"
          >
            {paragraph}
          </Reveal>
          <Reveal delay={0.4} className="mt-8">
            <Button href={ctaHref} variant="secondary">
              {ctaLabel}
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
