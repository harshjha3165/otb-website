import Image from "next/image";
import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";
import type { Brand } from "@/content/brands";

type BrandGridProps = {
  id?: string;
  eyebrow: string;
  title: string;
  brands: Brand[];
  ctaLabel?: string;
  ctaHref?: string;
};

export function BrandGrid({
  id,
  eyebrow,
  title,
  brands,
  ctaLabel,
  ctaHref,
}: BrandGridProps) {
  return (
    <Section id={id}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextReveal
            as="h2"
            text={title}
            delay={0.1}
            className="mt-5 max-w-2xl font-display text-display-m text-ink"
          />
        </div>
        {ctaHref && ctaLabel && (
          <Reveal delay={0.2}>
            <Button href={ctaHref} variant="secondary">
              {ctaLabel}
            </Button>
          </Reveal>
        )}
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {brands.map((brand, i) => (
          <li key={brand.name}>
            <Reveal delay={Math.min(i, 8) * 0.04}>
              <div className="group relative flex aspect-[3/2] items-center justify-center rounded-2xl border border-hairline px-6 transition-shadow duration-500 ease-expo-out hover:border-transparent hover:shadow-glow">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-b from-beige/60 to-beige opacity-0 transition-opacity duration-500 ease-expo-out group-hover:opacity-100"
                />
                {brand.logo ? (
                  <Image
                    src={brand.logo.src}
                    alt={brand.unlabelled ? "Brand name to be confirmed" : brand.name}
                    width={brand.logo.width}
                    height={brand.logo.height}
                    sizes="220px"
                    className="relative h-auto max-h-20 w-auto max-w-[75%] opacity-70 transition duration-500 ease-expo-out group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : (
                  <span className="relative font-display text-3xl lowercase text-ink opacity-70 transition duration-500 ease-expo-out group-hover:scale-105 group-hover:opacity-100 sm:text-4xl">
                    {brand.name}
                  </span>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
