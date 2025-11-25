import type { Metadata } from "next";
import TestNotificationsClient from "./test-notifications-client";

export const metadata: Metadata = {
  title: "Test Notifications | SwapMySkill",
  description: "Test page for notification system",
};

export default function TestNotificationsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <TestNotificationsClient />
    </div>
  );
}