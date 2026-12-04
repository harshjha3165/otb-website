export type Brand = {
  name: string;
  /** True for the deck's one unlabelled logo mark (origami-bird). No name to
   * guess at — ask the client rather than inventing one. */
  unlabelled?: boolean;
};

// Logo assets are not yet available (see public/images/photos/README.md) —
// these render as text-only cards in components/sections/BrandGrid.tsx and
// on the Brands & Partners page until real vector marks are supplied.
export const brands: Brand[] = [
  { name: "DLF Avenue Saket" },
  { name: "Johnnie Walker" },
  { name: "Xero Degrees" },
  { name: "The Trost" },
  { name: "One8 Commune" },
  { name: "Bacardí" },
  { name: "Ivoryy Fusion Bar" },
  { name: "Urbanic" },
  { name: "Jùù Jùù" },
  { name: "Medusa" },
  { name: "GICW (Global India Couture Week)" },
  { name: "Jameson" },
  { name: "Gola Sizzlers" },
  { name: "Smoke Lab Vodka" },
  { name: "Cornitos" },
  { name: "Unlabelled mark", unlabelled: true },
];
