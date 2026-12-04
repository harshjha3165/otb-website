export type ApproachPhase = {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Which part of the portrait photo to keep when cropped to a wide card. */
  imagePosition: string;
};

// Canonical six-phase framework. The deck also contains a conflicting
// five-step version (Discover / Curate / Create / Amplify / Grow) — per
// CLAUDE.md this six-phase model is authoritative everywhere on the site.
export const approach: ApproachPhase[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding your brand and defining the opportunity.",
    image: "/images/photos/approach-01-discover.jpg",
    imageAlt: "OTB team in a discovery session, mapping brand opportunity",
    imagePosition: "50% 8%",
  },
  {
    number: "02",
    title: "Strategize",
    description: "Building the roadmap for meaningful impact.",
    image: "/images/photos/approach-02-strategize.jpg",
    imageAlt: "Strategy planning session for a brand roadmap",
    imagePosition: "50% 46%",
  },
  {
    number: "03",
    title: "Curate",
    description: "Selecting the right creators, partners, and experiences.",
    image: "/images/photos/approach-03-curate.jpg",
    imageAlt: "Curating creators and partners for a brand campaign",
    imagePosition: "50% 28%",
  },
  {
    number: "04",
    title: "Activate",
    description: "Executing seamless, experience-led campaigns.",
    image: "/images/photos/approach-04-activate.jpg",
    imageAlt: "Live activation of an experience-led campaign",
    imagePosition: "50% 30%",
  },
  {
    number: "05",
    title: "Amplify",
    description: "Turning moments into stories and stories into influence.",
    image: "/images/photos/approach-05-amplify.jpg",
    imageAlt: "Creators capturing content to amplify a campaign moment",
    imagePosition: "50% 32%",
  },
  {
    number: "06",
    title: "Evolve",
    description: "Measuring impact and building long-term brand value.",
    image: "/images/photos/approach-06-evolve.jpg",
    imageAlt: "Reviewing campaign impact and long-term brand value",
    imagePosition: "50% 35%",
  },
];
