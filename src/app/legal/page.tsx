import type { Metadata } from "next";
import LegalClientPage from "./legal-client";
import { Breadcrumbs } from "@/components/Breadcrumbs";

// Metadata export stays at the top level for server-side rendering
export const metadata: Metadata = {
  title: "Legal Terms & Privacy Policy | SwapMySkill",
  description: "Read our terms of service, privacy policy, and cookie usage. Understand how we protect your data and your rights on our skill exchange platform.",
  alternates: {
    canonical: '/legal',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swapmyskill.com/legal",
    title: "Legal Terms & Privacy Policy | SwapMySkill",
    description: "Read our terms of service, privacy policy, and cookie usage. Understand how we protect your data and your rights on our skill exchange platform.",
    siteName: "SwapMySkill",
    images: [
      {
        url: "https://swapmyskill.com/legal-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Legal Terms & Privacy Policy | SwapMySkill",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Terms & Privacy Policy | SwapMySkill",
    description: "Read our terms of service, privacy policy, and cookie usage. Understand how we protect your data and your rights on our skill exchange platform.",
    images: ["https://swapmyskill.com/legal-og-image.jpg"],
  },
};

// Schema markup for legal page
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Legal Terms & Privacy Policy",
  "description": "Read our terms of service, privacy policy, and cookie usage. Understand how we protect your data and your rights on our skill exchange platform.",
  "author": {
    "@type": "Organization",
    "name": "SwapMySkill"
  },
  "publisher": {
    "@type": "Organization",
    "name": "SwapMySkill",
    "logo": {
      "@type": "ImageObject",
      "url": "https://swapmyskill.com/logo.png"
    }
  },
  "datePublished": new Date().toISOString(),
  "dateModified": new Date().toISOString()
};

export default function LegalPage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Legal', href: '/legal' }
      ]} />
      <LegalClientPage schema={articleSchema} />
    </>
  );
}