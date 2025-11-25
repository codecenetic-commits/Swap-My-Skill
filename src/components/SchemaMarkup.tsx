import Script from 'next/script';

export function SchemaMarkup() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "SwapMySkill",
    "url": "https://swapmyskill.com",
    "logo": "https://swapmyskill.com/logo.png",
    "description": "A peer-to-peer skill exchange platform where users can trade their skills for others without money.",
    "sameAs": [
      "https://twitter.com/swapmyskill",
      "https://linkedin.com/company/swapmyskill",
      "https://github.com/swapmyskill"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "SwapMySkill",
    "url": "https://swapmyskill.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://swapmyskill.com/skills?query={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  // BreadcrumbList schema will be added dynamically on each page

  return (
    <>
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}