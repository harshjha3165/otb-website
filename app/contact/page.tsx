import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { ContactForm } from "@/components/sections";
import { contactCopy } from "@/content/contact";
import { siteConfig } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Connect",
  description: `Brands and creators, start a conversation with Out of the Box. Or write to us at ${siteConfig.email}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    // Just the form: no page header, so people can start straight away.
    <Section className="pt-12 lg:pt-20">
      <h1 className="sr-only">{contactCopy.pageTitle}</h1>
      <ContactForm
        email={siteConfig.email}
        instagramHandle={siteConfig.instagramHandle}
        instagramUrl={siteConfig.instagramUrl}
      />
    </Section>
  );
}
