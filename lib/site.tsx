import type { Metadata } from "next";

export const siteUrl = "https://egbe.ai";
export const dashboardUrl = "https://dashboard.egbe.ai/";
export const docsUrl = "https://docs.egbe.ai/";
export const organizationId = `${siteUrl}/#organization`;

export const socialProfiles = {
  LinkedIn: "https://www.linkedin.com/company/egbe-ai/",
  X: "https://x.com/Egbe_ai",
  YouTube: "https://www.youtube.com/@egbe-ai",
  Reddit: "https://www.reddit.com/user/EgbeAI/",
};

export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: "Egbe",
  legalName: "Egbe, Inc.",
  url: siteUrl,
  logo: `${siteUrl}/logos/2K/white-bg-2048.png`,
  description: "Egbe helps AI agents find customers for a product that is already built: tested playbooks and skills, ready ad accounts, and tools to launch ads and email outreach.",
  email: "hello@egbe.ai",
  foundingDate: "2026",
  sameAs: Object.values(socialProfiles),
  address: {
    "@type": "PostalAddress",
    streetAddress: "8 The Green, Suite 14245",
    addressLocality: "Dover",
    addressRegion: "DE",
    postalCode: "19901",
    addressCountry: "US",
  },
  contactPoint: [
    { "@type": "ContactPoint", email: "hello@egbe.ai", contactType: "customer support", availableLanguage: ["English"] },
    { "@type": "ContactPoint", email: "team@egbe.ai", contactType: "team", availableLanguage: ["English"] },
  ],
};

export const homeImage = {
  url: "/og-image.png?v=20261209",
  width: 1200,
  height: 630,
  alt: "Give your AI agent the tools to find customers on autopilot. An AI agent connected to Egbe lists four steps: research, prepare, launch and grow.",
};

export function getMetadata({
  path, title, description, image = homeImage, socialDescription = description, article,
}: {
  path: string;
  title: string;
  description: string;
  image?: typeof homeImage;
  socialDescription?: string;
  article?: { publishedTime?: string; modifiedTime?: string };
}): Metadata {
  const social = { title, description, url: path, siteName: "Egbe", locale: "en_US", images: [image] };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: article ? { ...social, type: "article", ...article } : { ...social, type: "website" },
    twitter: { card: "summary_large_image", title, description: socialDescription, images: [image] },
  };
}

export function JsonLd({ value }: { value: Record<string, unknown> }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...value }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
