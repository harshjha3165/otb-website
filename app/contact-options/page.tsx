import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ContactForm } from "@/components/sections";
import type { ChooserStyle } from "@/components/sections/AudienceChooser";
import { Eyebrow } from "@/components/ui";
import { siteConfig } from "@/content/site";

// Temporary review page: four ways to choose Brand or Creator on the Connect
// page, one above another. Not linked anywhere and kept out of search.
// Delete it once one is chosen.
export const metadata: Metadata = {
  title: "Connect page options",
  robots: { index: false, follow: false },
};

const options: { style: ChooserStyle; name: string; note: string }[] = [
  {
    style: "sentence",
    name: "Sentence",
    note: "Click the underlined word to flip it between brand and creator.",
  },
  {
    style: "photos",
    name: "Photo cards",
    note: "The chosen card is in colour; the other turns black and white.",
  },
  {
    style: "switch",
    name: "Sliding switch",
    note: "A black block slides under the chosen word.",
  },
  {
    style: "headlines",
    name: "Two headlines",
    note: "The chosen line stays black; the other fades.",
  },
];

export default function ContactOptionsPage() {
  return (
    <>
      <Section className="pb-0 pt-12 lg:pt-20">
        <h1 className="font-display text-display-m text-ink">Connect page: four options</h1>
        <p className="mt-5 max-w-measure text-body-l text-ash">
          Each one works. Click around, then pick the one you like.
        </p>
      </Section>

      {options.map((option, i) => (
        <Section key={option.style} className="border-b border-hairline last:border-b-0">
          <div className="mb-16 flex flex-col gap-2 border-l-2 border-ink pl-5">
            <Eyebrow>Option {i + 1}</Eyebrow>
            <h2 className="font-sans text-display-s font-semibold text-ink">{option.name}</h2>
            <p className="text-body text-ash">{option.note}</p>
          </div>
          <ContactForm
            chooser={option.style}
            email={siteConfig.email}
            instagramHandle={siteConfig.instagramHandle}
            instagramUrl={siteConfig.instagramUrl}
          />
        </Section>
      ))}
    </>
  );
}
