export type SubService = {
  title: string;
  description: string;
};

export type ServicePillar = {
  number: string;
  title: string;
  image: string;
  imageAlt: string;
  subServices: SubService[];
};

export const services: ServicePillar[] = [
  {
    number: "01",
    title: "Brand Consulting & Campaign Execution",
    image: "/images/photos/services-01-brand-consulting.jpg",
    imageAlt: "OTB team consulting on brand campaign strategy",
    subServices: [
      {
        title: "Signature Campaigns",
        description:
          "Strategic creator-led campaigns crafted to launch products, amplify brand presence, and deliver meaningful engagement across digital and physical touchpoints.",
      },
      {
        title: "Marketing",
        description:
          "End-to-end marketing solutions bringing together strategy, creators, content, partnerships, and execution to drive sustainable brand growth.",
      },
      {
        title: "OTB-Partnerships",
        description:
          "Long-term strategic collaborations that position your brand within the right ecosystems, unlocking visibility, credibility, and lasting commercial value.",
      },
    ],
  },
  {
    number: "02",
    title: "Culture and Community",
    image: "/images/photos/services-02-culture-community.jpg",
    imageAlt: "Creators and community gathered at an OTB brand activation",
    subServices: [
      {
        title: "Brand IPs",
        description:
          "Proprietary concepts, recurring experiences, and ownable platforms that become an integral part of your brand identity and cultural presence.",
      },
      {
        title: "Creator Network",
        description:
          "A carefully curated network of creators, tastemakers, and storytellers selected to authentically represent your brand.",
      },
      {
        title: "Community",
        description:
          "Meaningful communities built through creator engagement, shared experiences, and strategic collaborations that foster loyalty beyond campaigns.",
      },
    ],
  },
  {
    number: "03",
    title: "Experience Curation",
    image: "/images/photos/services-03-experience-curation.jpg",
    imageAlt: "Guests at a curated OTB brand experience",
    subServices: [
      {
        title: "Brand Experiences",
        description:
          "Bespoke experiences designed exclusively for your brand, transforming launches, activations, and hospitality into memorable moments.",
      },
      {
        title: "Exclusive Experiences",
        description:
          "Invitation-only gatherings for creators, media, industry leaders, and brand communities, designed to build relationships and generate premium storytelling.",
      },
      {
        title: "Launch Experiences",
        description:
          "High-impact launch moments combining creators, content, and immersive experiences to introduce new brands, products, or venues.",
      },
    ],
  },
];
