import type { Metadata } from "next";
import AuthClient from "./auth-client";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Authentication | SwapMySkill",
  description: "Sign up or log in to your SwapMySkill account to start exchanging skills.",
  alternates: {
    canonical: '/auth',
  },
};

export default function AuthPage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Authentication', href: '/auth' }
      ]} />
      <AuthClient />
    </>
  );
}