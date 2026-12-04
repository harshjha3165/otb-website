import { siteConfig } from "@/content/site";

export type Brand = {
  name: string;
  /** Omit until a logo file exists; the name is then set in type. */
  logo?: { src: string; width: number; height: number };
  /** True for the deck's one unlabelled logo mark (origami-bird). No name to
   * guess at — ask the client rather than inventing one. */
  unlabelled?: boolean;
};

// Logos are cut from the "Our Brands" page of the deck. Replace them with the
// brands' own vector files when those are supplied.
export const brands: Brand[] = [
  { name: "DLF Avenue Saket", logo: { src: "/images/brands/dlf-avenue-saket.png", width: 326, height: 240 } },
  { name: "Johnnie Walker", logo: { src: "/images/brands/johnnie-walker.png", width: 346, height: 240 } },
  { name: "Xero Degrees", logo: { src: "/images/brands/xero-degrees.png", width: 157, height: 240 } },
  { name: "The Trost", logo: { src: "/images/brands/the-trost.png", width: 420, height: 77 } },
  { name: "One8 Commune", logo: { src: "/images/brands/one8-commune.png", width: 420, height: 174 } },
  { name: "Bacardí", logo: { src: "/images/brands/bacardi.png", width: 335, height: 240 } },
  { name: "Ivoryy Fusion Bar", logo: { src: "/images/brands/ivoryy-fusion-bar.png", width: 252, height: 240 } },
  // TODO: client to supply Savana's logo file. Typeset until then.
  { name: "Savana" },
  { name: "Jùù Jùù", logo: { src: "/images/brands/juu-juu.png", width: 416, height: 157 } },
  { name: "Medusa", logo: { src: "/images/brands/medusa.png", width: 420, height: 65 } },
  { name: "GICW (Global India Couture Week)", logo: { src: "/images/brands/gicw.png", width: 420, height: 168 } },
  { name: "Jameson", logo: { src: "/images/brands/jameson.png", width: 385, height: 240 } },
  { name: "Gola Sizzlers", logo: { src: "/images/brands/gola-sizzlers.png", width: 189, height: 240 } },
  { name: "Smoke Lab Vodka", logo: { src: "/images/brands/smoke-lab-vodka.png", width: 174, height: 240 } },
  { name: "Cornitos", logo: { src: "/images/brands/cornitos.png", width: 420, height: 218 } },
  { name: "Unlabelled mark", logo: { src: "/images/brands/unlabelled.png", width: 226, height: 240 }, unlabelled: true },
];

// Home page: community and brands side by side.
export const collectiveCopy = {
  creators: {
    title: "Our community",
    ctaLabel: "Join the community",
    // Opens an email, since the contact form does not send yet.
    ctaHref: `mailto:${siteConfig.email}?subject=Join%20the%20community`,
  },
  brands: {
    title: "Our brands",
    ctaLabel: "Become a partner",
    ctaHref: `mailto:${siteConfig.email}?subject=Become%20a%20partner`,
  },
};
