import Image from "next/image";
import { Section } from "@/components/layout";
import { Reveal, TextReveal } from "@/components/motion";
import { Button, Eyebrow } from "@/components/ui";
import type { Brand } from "@/content/brands";
import type { Creator } from "@/content/creators";
import { cn } from "@/lib/utils";

type ShowcaseRowProps = {
  id: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  className?: string;
} & (
  | { kind: "brands"; items: Brand[] }
  | { kind: "creators"; items: Creator[] }
);

function BrandCards({ brands, copy }: { brands: Brand[]; copy?: boolean }) {
  return (
    // The second copy exists only to make the loop seamless.
    <ul aria-hidden={copy || undefined} className={cn("flex", copy && "motion-reduce:hidden")}>
      {brands.map((brand) => (
        <li key={brand.name} className="py-4 pr-4">
          <div className="group relative flex h-36 w-56 items-center justify-center rounded-2xl border border-hairline px-6 transition-shadow duration-500 ease-expo-out hover:border-transparent hover:shadow-glow">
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
                sizes="200px"
                className="relative h-auto max-h-20 w-auto max-w-[80%] opacity-70 transition duration-500 ease-expo-out group-hover:scale-105 group-hover:opacity-100"
              />
            ) : (
              <span className="relative font-display text-3xl lowercase text-ink opacity-70 transition duration-500 ease-expo-out group-hover:scale-105 group-hover:opacity-100">
                {brand.name}
              </span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function CreatorCards({ creators, copy }: { creators: Creator[]; copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={cn("flex", copy && "motion-reduce:hidden")}>
      {creators.map((creator) => (
        <li key={creator.name} className="pr-4">
          <div
            tabIndex={copy ? -1 : 0}
            className="group relative h-[20rem] w-[15rem] overflow-hidden rounded-2xl bg-chalk focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
          >
            <Image
              src={creator.image}
              alt={creator.name}
              fill
              sizes="240px"
              className="object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent px-4 pb-4 pt-12 text-body font-medium text-paper opacity-0 transition-opacity duration-300 ease-expo-out group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              {creator.name}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A heading with one full-width row that never stops moving: brands travel
 * left to right, creators right to left. With reduced motion the row scrolls
 * by hand instead. */
export function ShowcaseRow(props: ShowcaseRowProps) {
  const { id, eyebrow, title, ctaLabel, ctaHref, className } = props;

  return (
    <Section id={id} bleed className={cn("scroll-mt-20", className)}>
      <div className="mx-auto flex w-full max-w-site flex-col gap-6 px-gutter lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <TextReveal
            as="h2"
            text={title}
            delay={0.1}
            className="mt-5 max-w-2xl font-display text-display-m text-ink"
          />
        </div>
        <Reveal delay={0.2}>
          <Button href={ctaHref} variant="secondary">
            {ctaLabel}
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
        <div
          className={cn(
            "flex w-max motion-reduce:animate-none",
            props.kind === "brands" ? "animate-slide-right" : "animate-slide-left"
          )}
        >
          {props.kind === "brands" ? (
            <>
              <BrandCards brands={props.items} />
              <BrandCards brands={props.items} copy />
            </>
          ) : (
            <>
              <CreatorCards creators={props.items} />
              <CreatorCards creators={props.items} copy />
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
