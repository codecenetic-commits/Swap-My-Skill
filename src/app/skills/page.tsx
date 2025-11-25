import type { Metadata } from "next";
import AllSkillsClientPage from "./skills-client";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Browse All Digital Skills | SwapMySkill Directory",
  description: "Discover the complete directory of digital skills available for exchange. Find what you need and offer what you're good at.",
  alternates: {
    canonical: '/skills',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swapmyskill.com/skills",
    title: "Browse All Digital Skills | SwapMySkill Directory",
    description: "Discover the complete directory of digital skills available for exchange. Find what you need and offer what you're good at.",
    siteName: "SwapMySkill",
    images: [
      {
        url: "https://swapmyskill.com/skills-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Browse All Digital Skills | SwapMySkill Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse All Digital Skills | SwapMySkill Directory",
    description: "Discover the complete directory of digital skills available for exchange. Find what you need and offer what you're good at.",
    images: ["https://swapmyskill.com/skills-og-image.jpg"],
  },
};

// Extended skills data with more entries for the comprehensive listing
const skills = [
  { id: 1, name: "React Development", category: "dev" },
  { id: 2, name: "UI/UX Design", category: "design" },
  { id: 3, name: "Copywriting", category: "writing" },
  { id: 4, name: "Video Editing", category: "video" },
  { id: 5, name: "Logo Design", category: "design" },
  { id: 6, name: "SEO Optimization", category: "marketing" },
  { id: 7, name: "Mobile App Development", category: "dev" },
  { id: 8, name: "Content Writing", category: "writing" },
  { id: 9, name: "Motion Graphics", category: "video" },
  { id: 10, name: "Brand Identity", category: "design" },
  { id: 11, name: "Social Media Management", category: "marketing" },
  { id: 12, name: "Photography", category: "photo" },
  { id: 13, name: "Node.js Development", category: "dev" },
  { id: 14, name: "Illustration", category: "design" },
  { id: 15, name: "Technical Writing", category: "writing" },
  { id: 16, name: "3D Animation", category: "video" },
  { id: 17, name: "Web Design", category: "design" },
  { id: 18, name: "Email Marketing", category: "marketing" },
  { id: 19, name: "Data Analysis", category: "dev" },
  { id: 20, name: "Digital Painting", category: "design" },
  { id: 21, name: "Script Writing", category: "writing" },
  { id: 22, name: "Drone Videography", category: "video" },
  { id: 23, name: "Sound Design", category: "music" },
  { id: 24, name: "Portrait Photography", category: "photo" },
  { id: 25, name: "PPC Advertising", category: "marketing" },
  { id: 26, name: "Game Development", category: "dev" },
  { id: 27, name: "Typography Design", category: "design" },
  { id: 28, name: "Grant Writing", category: "writing" },
  { id: 29, name: "Color Grading", category: "video" },
  { id: 30, name: "Music Production", category: "music" },
  { id: 31, name: "Product Photography", category: "photo" },
  { id: 32, name: "Influencer Marketing", category: "marketing" },
  { id: 33, name: "Blockchain Development", category: "dev" },
  { id: 34, name: "Packaging Design", category: "design" },
  { id: 35, name: "Resume Writing", category: "writing" },
  { id: 36, name: "Documentary Filmmaking", category: "video" },
  { id: 37, name: "Audio Engineering", category: "music" },
  { id: 38, name: "Food Photography", category: "photo" },
  { id: 39, name: "Affiliate Marketing", category: "marketing" },
  { id: 40, name: "Machine Learning", category: "dev" },
];

export default function AllSkillsPage() {
  // Schema markup for skills page
  const skillsSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Digital Skills Directory",
    "itemListElement": skills.map((skill, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Thing",
        "name": skill.name,
        "description": `Skill category: ${["Development", "Design", "Writing", "Video", "Music", "Photography", "Marketing"][["dev", "design", "writing", "video", "music", "photo", "marketing"].indexOf(skill.category)] || "Other"}`
      }
    }))
  };

  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Skills', href: '/skills' }
      ]} />
      <AllSkillsClientPage skillsSchema={skillsSchema} />
    </>
  );
}