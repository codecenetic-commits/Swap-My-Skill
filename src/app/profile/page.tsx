import type { Metadata } from "next";
import ProfileClient from "./profile-client";

export const metadata: Metadata = {
  title: "Profile | SwapMySkill",
  description: "Manage your SwapMySkill profile information.",
  alternates: {
    canonical: '/profile',
  },
};

export default function ProfilePage() {
  return <ProfileClient />;
}