import type { Metadata } from "next";
import ContactsClient from './contacts-client';
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Contact Us | SwapMySkill",
  description: "Get in touch with the SwapMySkill team. Have questions or feedback? We'd love to hear from you.",
  alternates: {
    canonical: '/contacts',
  },
};

export default function ContactsPage() {
  return (
    <>
      <Breadcrumbs items={[
        { name: 'Home', href: '/' },
        { name: 'Contact', href: '/contacts' }
      ]} />
      <ContactsClient />
    </>
  );
}