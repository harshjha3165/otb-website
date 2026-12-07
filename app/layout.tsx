import type { Metadata } from "next";
import { AccessGate, Footer, Nav } from "@/components/layout";
import { MotionProvider, SmoothScroll } from "@/components/motion";
import { siteConfig } from "@/content/site";
import { accessScript } from "@/lib/access";
import { display, sans } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.fullName,
    template: `%s | ${siteConfig.fullName}`,
  },
  applicationName: siteConfig.fullName,
  description: siteConfig.description,
  // Keeps the review build out of search results.
  robots:
    process.env.SITE_PREVIEW === "true"
      ? { index: false, follow: false }
      : undefined,
  openGraph: {
    title: siteConfig.fullName,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.fullName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.fullName,
    description: siteConfig.description,
  },
};

// Organization says who OTB is; WebSite tells Google the site's name for
// search results ("Out of the Box – OTB").
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.fullName,
    alternateName: [siteConfig.name, siteConfig.shortName],
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    sameAs: [siteConfig.instagramUrl],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.fullName,
    alternateName: [siteConfig.name, siteConfig.shortName],
    url: `${siteConfig.url}/`,
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The head script below may mark <html> before React loads, hence
    // suppressHydrationWarning.
    <html
      lang="en"
      className={`${sans.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* eslint-disable-next-line react/no-danger */}
        <script dangerouslySetInnerHTML={{ __html: accessScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />
        <AccessGate />
        <MotionProvider>
          <SmoothScroll />
          <div id="site">
            <a
              href="#main"
              className="fixed left-4 top-4 z-[100] -translate-y-24 bg-ink px-4 py-3 text-caption text-paper transition-transform focus:translate-y-0"
            >
              Skip to content
            </a>
            <Nav />
            <main id="main">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
