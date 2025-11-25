import type { Metadata } from "next";
import Script from 'next/script';
import { HomeClient } from "./home-client";

export const metadata: Metadata = {
  title: "SwapMySkill - Trade Skills, Not Money | Free Skill Exchange",
  description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent. Join our community of skilled professionals today!",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swapmyskill.com",
    title: "SwapMySkill - Trade Skills, Not Money",
    description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent.",
    siteName: "SwapMySkill",
    images: [
      {
        url: "https://swapmyskill.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SwapMySkill - Trade Skills, Not Money",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SwapMySkill - Trade Skills, Not Money",
    description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent.",
    images: ["https://swapmyskill.com/og-image.jpg"],
  },
};

// Schema markup for homepage
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "SwapMySkill",
  "url": "https://swapmyskill.com",
  "description": "A peer-to-peer skill exchange platform where users can trade their skills for others without money.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://swapmyskill.com/skills?query={search_term_string}",
    "query-input": "required name=search_term_string"
  }
};

// FAQ schema for the homepage
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is SwapMySkill really free to use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes! Our platform is completely free for all basic features. You can browse skills, create exchanges, and connect with other users at no cost. We only charge a small fee for optional premium features."
      }
    },
    {
      "@type": "Question",
      "name": "How do I ensure the quality of skills being offered?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We have a robust verification system and review process. All users can rate and review their exchange partners, and we highlight top-rated users. You can also view portfolios and previous exchanges before agreeing to a trade."
      }
    },
    {
      "@type": "Question",
      "name": "What if the skill exchange doesn't work out?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We encourage clear communication upfront about expectations. If an exchange isn't working, you can cancel it at any time. Our community guidelines and support team are here to help resolve any issues."
      }
    },
    {
      "@type": "Question",
      "name": "How do I protect my intellectual property?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "We recommend only sharing what's necessary for the exchange. For creative work, you can share watermarked versions or samples. Our terms of service protect your rights, and you retain ownership of all your work."
      }
    },
    {
      "@type": "Question",
      "name": "Can I offer partial skills or combine multiple skills?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Absolutely! Many users offer packages of related skills. For example, a designer might offer both logo design and business card design together. You can also break down larger projects into manageable exchanges."
      }
    },
    {
      "@type": "Question",
      "name": "How does the matching system work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our algorithm matches users based on skill needs and offerings, location (if relevant), ratings, and activity level. You can also search and browse skills manually to find the perfect match."
      }
    }
  ]
};

export default function Home() {
  return (
    <>
      <Script
        id="homepage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <HomeClient />
    </>
  );
}