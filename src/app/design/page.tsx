import type { Metadata } from "next";
import DesignSystem from "./design-client";

export const metadata: Metadata = {
  title: "Design System | SwapMySkill",
  description: "Explore our design system components, tokens, and patterns. A showcase of our UI elements and design principles.",
  alternates: {
    canonical: '/design',
  },
};

export default function DesignSystemPage() {
  return <DesignSystem />;
}