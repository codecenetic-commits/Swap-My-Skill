'use client';

import dynamic from 'next/dynamic';
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { StepFlow } from "@/components/StepFlow";
import { FeaturedExchanges } from "@/components/FeaturedExchanges";
import { ExploreSkills } from "@/components/ExploreSkills";
import { TrustAndSafety } from "@/components/TrustAndSafety";
import { CreatorGrowth } from "@/components/CreatorGrowth";
// Lazy load the Testimonials component
const Testimonials = dynamic(() => import("@/components/Testimonials").then(mod => mod.Testimonials), { ssr: false });
import { PricingAndFAQ } from "@/components/PricingAndFAQ";
import { Footer } from "@/components/Footer";

export function HomeClient() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />
      <Hero />
      <StepFlow />
      <FeaturedExchanges />
      <ExploreSkills />
      <TrustAndSafety />
      <CreatorGrowth />
      <Testimonials />
      <PricingAndFAQ />
      <Footer />
    </div>
  );
}