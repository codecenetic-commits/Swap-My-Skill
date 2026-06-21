import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LenisProvider } from "@/components/LenisProvider";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { SpeedInsights } from "@/components/SpeedInsights";
import { UserProvider } from "@/contexts/UserContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SwapMySkill - Trade Skills, Not Money | Free Skill Exchange",
    template: "%s | SwapMySkill"
  },
  description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent. Join our community of skilled professionals today!",
  keywords: ["skill exchange", "skill trading", "barter skills", "trade skills", "skill sharing", "talent exchange", "knowledge trading"],
  authors: [{ name: "SwapMySkill Team" }],
  creator: "SwapMySkill",
  publisher: "SwapMySkill",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  metadataBase: new URL('https://swapmyskill.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://swapmyskill.com",
    title: "SwapMySkill - Trade Skills, Not Money",
    description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent.",
    siteName: "SwapMySkill",
    images: [
      {
        url: "https://swapmyskill.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SwapMySkill - Trade Skills, Not Money",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SwapMySkill - Trade Skills, Not Money",
    description: "Exchange your skills for others on the #1 skill trading platform. No money needed - just talent.",
    images: ["https://swapmyskill.com/og-image.jpg"],
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preload" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" as="style" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" />
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `
        }} />
      </head>
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} antialiased`}
      >
        <LenisProvider>
          <ThemeProvider>
            <UserProvider>
              <NotificationProvider>
                <SchemaMarkup />
                <SpeedInsights />
                <AnalyticsTracker />
                {children}
              </NotificationProvider>
            </UserProvider>
          </ThemeProvider>
        </LenisProvider>
      </body>
    </html>
  );
}