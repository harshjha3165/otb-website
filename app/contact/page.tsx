import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { Reveal } from "@/components/motion";
import { Button, Eyebrow, PageHeader } from "@/components/ui";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell us about your brand. Reach Out of the Box at chatwithotb@gmail.com or @outofthebox.in.",
  path: "/contact",
});

const budgetRanges = [
  "Under ₹5L",
  "₹5L – ₹25L",
  "₹25L – ₹1Cr",
  "₹1Cr+",
  "Prefer to discuss",
];

const fieldStyles =
  "border border-hairline bg-paper px-4 py-3.5 text-body text-ink placeholder:text-ash focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const labelStyles = "text-caption font-medium text-ink";

export default function ContactPage() {
  return (
    <>
      <Section tone="paper" className="pb-0">
        <PageHeader
          eyebrow="Contact"
          title="Tell us about your brand."
          emphasis="brand"
          description="Whether you know exactly what you need or you're still shaping the idea, start the conversation here."
        />
      </Section>

      <Section tone="paper">
        <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <Reveal as="form" className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className={labelStyles}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                autoComplete="name"
                className={fieldStyles}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="brand" className={labelStyles}>
                Brand
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                required
                autoComplete="organization"
                className={fieldStyles}
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="budget" className={labelStyles}>
                Budget range
              </label>
              <select id="budget" name="budget" required className={fieldStyles}>
                <option value="">Select a range</option>
                {budgetRanges.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className={labelStyles}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className={fieldStyles}
              />
            </div>

            <Button type="submit" className="mt-4 self-start">
              Send message
            </Button>
          </Reveal>

          <Reveal delay={0.15} className="flex flex-col gap-10">
            <div>
              <Eyebrow>Email</Eyebrow>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-4 block font-display text-2xl text-ink underline decoration-hairline decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {siteConfig.email}
              </a>
            </div>

            <div>
              <Eyebrow>Instagram</Eyebrow>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 block font-display text-2xl text-ink underline decoration-hairline decoration-1 underline-offset-4 transition-colors hover:decoration-ink"
              >
                {siteConfig.instagramHandle}
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
