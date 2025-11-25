import type { Metadata } from "next";
import { Suspense } from 'react';
import ChatClient from './chat-client';

export const metadata: Metadata = {
  title: "Chat | SwapMySkill",
  description: "Chat with your skill exchange partners on SwapMySkill.",
  alternates: {
    canonical: '/chat',
  },
};

export default function ChatPage() {
  return (
    <Suspense fallback={<div>Loading chat...</div>}>
      <ChatClient />
    </Suspense>
  );
}