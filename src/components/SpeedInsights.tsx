'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { useEffect } from 'react';
import { Suspense } from 'react';

// Extend Window interface to include Vercel Speed Insights
declare global {
  interface Window {
    si?: () => void;
  }
}

function SpeedInsightsContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // This ensures the script is loaded and initialized
    const handleRouteChange = () => {
      if (typeof window !== 'undefined' && window.si) {
        window.si();
      }
    };

    handleRouteChange();
  }, [pathname, searchParams]);

  return (
    <Script
      src="https://va.vercel-scripts.com/v1/script.js"
      strategy="afterInteractive"
      onLoad={() => {
        if (typeof window !== 'undefined' && window.si) {
          window.si();
        }
      }}
    />
  );
}

export function SpeedInsights() {
  return (
    <Suspense fallback={null}>
      <SpeedInsightsContent />
    </Suspense>
  );
}