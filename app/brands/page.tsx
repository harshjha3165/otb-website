import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { BrandGrid, CTA } from "@/components/sections";
import { PageHeader } from "@/components/ui";
import { brands } from "@/content/brands";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Brands & Partners",
  description:
    "DLF Avenue Saket, Johnnie Walker, Bacardí, Jameson, and the other brands Out of the Box has partnered with.",
  path: "/brands",
});

export default function BrandsPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="Our Brands"
          title="Brands who've trusted us with the moment."
          emphasis="moment"
          description="From hospitality to fashion to spirits, these are the brands we've built cultural relevance with. Hover a card to see who."
        />
      </Section>

      <BrandGrid
        eyebrow="Brands & Partners"
        title="The full list."
        brands={brands}
      />

      <CTA
        title="Want your brand on this list?"
        emphasis="list"
        ctaLabel="Start a conversation"
        ctaHref="/contact"
      />
    </>
  );
}
