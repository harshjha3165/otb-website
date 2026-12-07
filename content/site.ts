export type NavLink = {
  label: string;
  href: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  brand: string;
};

export const siteConfig = {
  name: "Out of the Box",
  shortName: "OTB",
  // How the site is named in browser tabs, link previews and search results.
  fullName: "Out of the Box – OTB",
  url: "https://otbhouse.in",
  tagline: "Great brands aren't advertised. They're experienced.",
  description:
    "Out of the Box is a strategic brand-experience and cultural-marketing company building cultural relevance for brands through curated experiences, creator partnerships, and purposeful storytelling.",
  eyebrow: "A Culture-Led Ecosystem for Brands",
  pillars: ["Brands", "Creators", "Experiences"],
  positioning:
    "Building brands through creators, culture, and unforgettable experiences.",
  email: "work@otbhouse.in",
  instagramHandle: "@otbhouse.in",
  instagramUrl: "https://www.instagram.com/otbhouse.in",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Connect", href: "/contact" },
];

// The Work page: services, brands and creators together.
export const workCopy = {
  eyebrow: "Work",
  title: "What we do, and who we do it with.",
  emphasis: "with",
  description:
    "Our three pillars of work, the brands we've partnered with, and the creators in our community.",
  sections: [
    { label: "Services", href: "#services" },
    { label: "Brands", href: "#brands" },
    { label: "Creators", href: "#creators" },
  ],
  brands: { eyebrow: "Brands", title: "Brands we've worked with." },
  creators: {
    eyebrow: "Community",
    title: "The creators in our community.",
    ctaLabel: "Join the community",
  },
};

// The PIN screen in front of the site (components/layout/AccessGate.tsx).
export const gateCopy = {
  eyebrow: "By invitation only",
  title: "Enter your PIN.",
  label: "Four-digit PIN",
  error: "That PIN didn't work. Try again.",
  help: {
    question: "Need a PIN?",
    title: "Reserved for our community.",
    body: "Access is extended personally to members of the Out of the Box community. Our apologies that the door is closed for now. We hope to welcome you soon.",
    close: "Close",
  },
  // Shown once the right PIN is entered, one line at a time, before the
  // site opens.
  welcome: {
    lines: [
      { title: "Welcome to Out of the Box." },
      {
        title: "A community built on meaningful connections.",
        body: "Out of the Box – OTB brings together creators, brands and like-minded individuals through culture and curated experiences that inspire lasting connections.",
      },
      {
        title: "Conversations of real value, across the globe.",
        body: "Creating high-value conversations and meaningful connections through experiences that bring communities together across the globe.",
      },
    ] as { title: string; body?: string }[],
    back: "Back",
    next: "Next",
    enter: "Enter",
  },
};

export const menuCopy = {
  open: "Menu",
  close: "Close",
  talk: "Let's talk",
  // TODO: temporary, for comparing menu videos. Remove once one is chosen.
  videoTest: { label: "Test video", crowd: "Crowd", cubes: "Cubes" },
  contactPrompt: "Start a conversation",
};

// Every page, for the sitemap.
export const pageLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Approach", href: "/approach" },
  { label: "Services", href: "/services" },
  { label: "Creator Network", href: "/creator-network" },
  { label: "Experiences", href: "/experiences" },
  { label: "Brands", href: "/brands" },
  { label: "Contact", href: "/contact" },
];

// TODO: client to supply — DO NOT SHIP PLACEHOLDER
// The deck contains no testimonials, quotes, or client statements. Do not
// fabricate any. The Testimonials section renders nothing while this is
// empty — see components/sections/Testimonials.tsx.
export const testimonials: Testimonial[] = [];

// Home page introduction, supplied by the client (spelling corrected).
export const homeIntro =
  "Out of the Box is an ecosystem for brands. We curate exclusive campaigns and brand experiences.";

// Verbatim from the deck, "About Us" (page 2). Do not paraphrase.
export const aboutCopy = {
  paragraphs: [
    "Out of the Box is a strategic brand experience and cultural marketing company that helps ambitious brands build cultural relevance through curated experiences, creator partnerships, and purposeful storytelling.",
    "We partner with hospitality, lifestyle, fashion, beauty, wellness, and modern consumer brands to transform marketing into experiences that inspire conversations, elevate brand perception, and create lasting brand value.",
    "We believe the strongest brands aren't built through campaigns alone—they're built through experiences people remember.",
  ],
};

// Creator Network page — expanded from the "Creator Network" and
// "Community" sub-services (content/services.ts, pillar 02). The deck is
// thin here, so this stays close to the two claims it actually makes:
// a curated network of creators/tastemakers/storytellers, and community
// built through creator engagement. No follower counts, tiers, or named
// creators are invented.
export const creatorNetworkCopy = {
  eyebrow: "Creator Network",
  title: "Curated for fit, not for follower count.",
  intro:
    "A carefully curated network of creators, tastemakers, and storytellers selected to authentically represent your brand and create impactful narratives.",
  philosophy: [
    {
      title: "Authenticity over reach",
      description:
        "Every creator is selected to represent your brand authentically — chosen for voice and fit within your world, not audience size alone.",
    },
    {
      title: "Culture first",
      description:
        "We look for creators already shaping the conversation in your category, so a partnership reads as native to the culture rather than dropped into it.",
    },
    {
      title: "Built for the long term",
      description:
        "Community is built through creator engagement, shared experiences, and strategic collaborations that foster loyalty beyond a single campaign.",
    },
  ],
  creatorKinds: ["Creators", "Tastemakers", "Storytellers"],
  partnershipNote:
    "Every partnership is curated inside our wider six-phase approach — from discovery through to evolving the relationship over time.",
};
