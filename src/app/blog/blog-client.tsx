'use client';

import { useEffect } from 'react';

export default function BlogClient({ htmlContent }: { htmlContent: string }) {
  useEffect(() => {
    // Parse the HTML content
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlContent, 'text/html');
    
    // Extract body content
    const body = doc.querySelector('body');
    if (body) {
      // Remove script tags from body content to avoid duplication
      const scripts = body.querySelectorAll('script');
      scripts.forEach(script => script.remove());
      
      // Set the body content
      document.body.innerHTML = body.innerHTML;
      
      // Copy over body attributes
      for (let i = 0; i < body.attributes.length; i++) {
        const attr = body.attributes[i];
        document.body.setAttribute(attr.name, attr.value);
      }
    }
    
    // Copy over head elements that are not already present
    const head = doc.querySelector('head');
    if (head) {
      const headElements = head.children;
      for (let i = 0; i < headElements.length; i++) {
        const element = headElements[i];
        // Only add elements that aren't already in the head
        if (element.tagName === 'LINK' || element.tagName === 'STYLE' || element.tagName === 'META') {
          // Check if element already exists
          const existing = document.head.querySelector(`${element.tagName}[href="${element.getAttribute('href')}"]`);
          if (!existing) {
            document.head.appendChild(element.cloneNode(true));
          }
        }
      }
    }
    
    // Load scripts after the DOM is updated
    const script = document.createElement('script');
    script.src = '/blog/js/script.js';
    script.async = true;
    document.body.appendChild(script);
  }, [htmlContent]);

  return null;
}