import type { Metadata } from "next";
import ProfileSetupClient from "./profile-setup-client";

export const metadata: Metadata = {
  title: "Profile Setup | SwapMySkill",
  description: "Complete your profile to start exchanging skills on SwapMySkill.",
  alternates: {
    canonical: '/profile-setup',
  },
};

export default function ProfileSetupPage() {
  return (
    <>
      <ProfileSetupClient />
    </>
  );
}