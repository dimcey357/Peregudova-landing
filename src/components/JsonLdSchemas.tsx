import { SITE_CONFIG } from '@/config/site';

export default function JsonLdSchemas() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Elena Peregudova — Massage in Berlin",
    url: SITE_CONFIG.url,
    telephone: "+4915172811848",
    email: "eperegudova@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ahrenshooper Str. 29",
      addressLocality: "Berlin",
      postalCode: "13051",
      addressCountry: "DE",
    },
    openingHours: "Mo-Sa 10:00-20:00",
    priceRange: "€€",
    image: `${SITE_CONFIG.url}/images/hero-portrait.webp`,
    description: "Professionelle therapeutische und kosmetische Massage in Berlin. Über 10 Jahre Erfahrung.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
    />
  );
}
