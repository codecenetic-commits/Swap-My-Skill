"use client";

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { Suspense } from 'react';

declare global {
  interface Window {
    gtag: any;
  }
}

function AnalyticsContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + searchParams.toString();
    
    // Track page view
    window.gtag('event', 'page_view', {
      page_path: url,
    });
    
    // Track scroll depth
    let scrollDepthsTracked = [false, false, false, false]; // 25%, 50%, 75%, 100%
    
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.body.offsetHeight;
      const winHeight = window.innerHeight;
      const scrollPercent = scrollTop / (docHeight - winHeight);
      const scrollPercentRounded = Math.round(scrollPercent * 100);
      
      if (scrollPercentRounded >= 25 && !scrollDepthsTracked[0]) {
        window.gtag('event', 'scroll_depth', {
          percent_scrolled: 25,
          page_path: url,
        });
        scrollDepthsTracked[0] = true;
      }
      
      if (scrollPercentRounded >= 50 && !scrollDepthsTracked[1]) {
        window.gtag('event', 'scroll_depth', {
          percent_scrolled: 50,
          page_path: url,
        });
        scrollDepthsTracked[1] = true;
      }
      
      if (scrollPercentRounded >= 75 && !scrollDepthsTracked[2]) {
        window.gtag('event', 'scroll_depth', {
          percent_scrolled: 75,
          page_path: url,
        });
        scrollDepthsTracked[2] = true;
      }
      
      if (scrollPercentRounded >= 100 && !scrollDepthsTracked[3]) {
        window.gtag('event', 'scroll_depth', {
          percent_scrolled: 100,
          page_path: url,
        });
        scrollDepthsTracked[3] = true;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Track outbound links
    const handleOutboundClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && link.hostname !== window.location.hostname) {
        window.gtag('event', 'click', {
          event_category: 'outbound',
          event_label: link.href,
          page_path: url,
        });
      }
    };
    
    document.addEventListener('click', handleOutboundClick);
    
    // Track file downloads
    const handleFileDownload = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a');
      
      if (link && (link.href.includes('.pdf') || link.href.includes('.doc') || link.href.includes('.zip'))) {
        window.gtag('event', 'file_download', {
          file_name: link.href.split('/').pop(),
          link_url: link.href,
          page_path: url,
        });
      }
    };
    
    document.addEventListener('click', handleFileDownload);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleOutboundClick);
      document.removeEventListener('click', handleFileDownload);
    };
  }, [pathname, searchParams]);

  return null;
}

export function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <AnalyticsContent />
    </Suspense>
  );
}