import type { Metadata } from "next";
import {
  AboutPreview,
  BrandGrid,
  CTA,
  FeaturedExperiences,
  Hero,
  ProcessTimeline,
  ServicesOverview,
  Testimonials,
} from "@/components/sections";
import { approach } from "@/content/approach";
import { brands } from "@/content/brands";
import { experienceTypes } from "@/content/experiences";
import { services } from "@/content/services";
import { aboutCopy, siteConfig, testimonials } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: siteConfig.tagline,
    description: siteConfig.description,
    path: "/",
    image: "/images/photos/hero-editorial.jpg",
  }),
  // The root segment's title.template doesn't apply to app/page.tsx itself,
  // so the branded suffix is set explicitly here to match every other page.
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
};

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={siteConfig.eyebrow}
        pillars={siteConfig.pillars}
        title="Great brands aren't advertised. They're experienced."
        emphasis="experienced"
        positioning={siteConfig.positioning}
        image="/images/photos/hero-editorial.jpg"
        imageAlt="An OTB brand experience in motion"
        ctaLabel="Start a conversation"
        ctaHref="/contact"
      />

      <AboutPreview
        eyebrow="About Us"
        title="Cultural relevance, built on purpose."
        paragraph={aboutCopy.paragraphs[0]!}
        image="/images/photos/about-office.jpg"
        imageAlt="Inside the OTB studio"
        ctaLabel="More about OTB"
        ctaHref="/about"
      />

      <ServicesOverview
        eyebrow="Our Expertise"
        title="Three pillars, one discipline."
        pillars={services}
        ctaLabel="See all services"
        ctaHref="/services"
      />

      <ProcessTimeline
        eyebrow="Our Approach"
        title="A six-phase framework for lasting brand value."
        phases={approach}
      />

      <FeaturedExperiences
        eyebrow="Experience Curation"
        title="Brand experiences worth remembering."
        experiences={experienceTypes}
        ctaLabel="Explore experiences"
        ctaHref="/experiences"
      />

      <BrandGrid
        eyebrow="Our Brands"
        title="Brands who've trusted us with the moment."
        brands={brands.slice(0, 8)}
        ctaLabel="View all partners"
        ctaHref="/brands"
      />

      <Testimonials
        eyebrow="What Brands Say"
        title="In their words."
        testimonials={testimonials}
      />

      <CTA
        title="Ready to build something worth remembering?"
        emphasis="remembering"
        description={siteConfig.positioning}
        ctaLabel="Get in touch"
        ctaHref="/contact"
      />
    </>
  );
}
