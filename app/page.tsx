import type { Metadata } from "next";
import {
  Collective,
  Hero,
  HeroStatement,
  PhaseGrid,
  ServicesOverview,
  WordBand,
  Testimonials,
} from "@/components/sections";
import { approach } from "@/content/approach";
import { brands, collectiveCopy } from "@/content/brands";
import { creators } from "@/content/creators";
import { services } from "@/content/services";
import { homeIntro, siteConfig, testimonials } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const baseMetadata = pageMetadata({
  title: siteConfig.tagline,
  description: siteConfig.description,
  path: "/",
  image: "/images/photos/hero-editorial.jpg",
});

// The home page is listed in search results and link previews by the name
// alone: "Out of the Box – OTB".
export const metadata: Metadata = {
  ...baseMetadata,
  title: { absolute: siteConfig.fullName },
  openGraph: { ...baseMetadata.openGraph, title: siteConfig.fullName },
  twitter: { ...baseMetadata.twitter, title: siteConfig.fullName },
};

export default function HomePage() {
  return (
    <>
      <Hero
        title={siteConfig.name}
        ctaLabel="Let's talk"
        ctaHref="/contact"
      />

      <HeroStatement
        label="About us"
        title={homeIntro}
        linkLabel="More about us"
        linkHref="/about"
      />

      <HeroStatement
        className="pt-0"
        label="What we believe"
        title="Great brands aren't advertised. They're experienced."
        emphasis="experienced"
        linkLabel="See our approach"
        linkHref="/approach"
      />

      <Collective
        community={collectiveCopy.creators}
        creators={creators}
        brandsIntro={collectiveCopy.brands}
        brands={brands}
      />

      <ServicesOverview
        eyebrow="Our Expertise"
        title="Three pillars, one discipline."
        pillars={services}
        ctaLabel="See all services"
        ctaHref="/services"
        footer={<WordBand words={siteConfig.pillars} />}
      />

      <PhaseGrid
        eyebrow="Our Approach"
        title="A six-phase framework for lasting brand value."
        phases={approach}
      />

      <Testimonials
        eyebrow="What Brands Say"
        title="In their words."
        testimonials={testimonials}
      />

      <HeroStatement
        dark
        label="Get in touch"
        title="Ready to build something worth remembering?"
        linkLabel="Let's talk"
        linkHref="/contact"
      />
    </>
  );
}
