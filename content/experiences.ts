export type ExperienceType = {
  slug: string;
  title: string;
  description: string;
  expanded: string;
  image: string;
  imageAlt: string;
};

// Expanded from Services pillar 03, "Experience Curation" — see
// content/services.ts for the canonical short-form descriptions. Copy here
// stays in OTB's voice but only elaborates on claims the deck already makes.
export const experienceTypes: ExperienceType[] = [
  {
    slug: "brand-experiences",
    title: "Brand Experiences",
    description:
      "Bespoke experiences designed exclusively for your brand, transforming launches, activations, and hospitality into memorable moments.",
    expanded:
      "Every brand experience starts from the same question: what should someone feel, not just see. We design the space, the pacing, and the details around that answer — so a launch, an activation, or a hospitality moment becomes something people genuinely connect with, not just attend.",
    image: "/images/photos/services-03-experience-curation.jpg",
    imageAlt: "A curated brand experience space set for guests",
  },
  {
    slug: "exclusive-experiences",
    title: "Exclusive Experiences",
    description:
      "Invitation-only gatherings for creators, media, industry leaders, and brand communities, designed to build relationships and generate premium storytelling.",
    expanded:
      "Some rooms are built to be small on purpose. We curate invitation-only gatherings — for creators, media, industry leaders, and brand communities — where the guest list matters as much as the venue. The intimacy is what makes the storytelling that comes out of it feel premium and real.",
    image: "/images/photos/services-03-experience-curation.jpg",
    imageAlt: "An intimate invitation-only gathering curated by OTB",
  },
  {
    slug: "launch-experiences",
    title: "Launch Experiences",
    description:
      "High-impact launch moments combining creators, content, and immersive experiences to introduce new brands, products, or venues.",
    expanded:
      "A launch has one shot to set the tone for everything after it. We bring creators, content, and immersive experience design together into a single high-impact moment — built to introduce a new brand, product, or venue with the cultural weight it deserves.",
    image: "/images/photos/services-03-experience-curation.jpg",
    imageAlt: "A high-impact brand launch moment produced by OTB",
  },
];
