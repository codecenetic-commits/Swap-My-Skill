import type { Metadata } from "next";
import DashboardClient from "./dashboard-client";

export const metadata: Metadata = {
  title: "Dashboard | SwapMySkill",
  description: "Your SwapMySkill dashboard - manage your skills and exchanges.",
  alternates: {
    canonical: '/dashboard',
  },
};

export default function DashboardPage() {
  return (
    <>
      <DashboardClient />
    </>
  );
}