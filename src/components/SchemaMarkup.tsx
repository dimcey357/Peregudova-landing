import { Helmet } from 'react-helmet-async';
import { useLang } from '@/contexts/LangContext';
import { SITE_CONFIG } from '@/config/site';

export default function SchemaMarkup() {
  const { t } = useLang();
  
  const title = t('seo.title') as string;
  const faqList = t('faq.list') as { q: string; a: string }[] | undefined;

  const graph: Record<string, unknown>[] = [];

  // 1. HealthAndBeautyBusiness
  graph.push({
    "@type": "HealthAndBeautyBusiness",
    "@id": `${SITE_CONFIG.url}/#business`,
    "name": title,
    "url": SITE_CONFIG.url,
    "telephone": SITE_CONFIG.phoneDisplay,
    "email": SITE_CONFIG.email,
    "image": `${SITE_CONFIG.url}${SITE_CONFIG.owner.photo}`,
    "priceRange": SITE_CONFIG.priceRange,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": SITE_CONFIG.address1.street,
      "addressLocality": SITE_CONFIG.address1.city,
      "postalCode": SITE_CONFIG.address1.zip,
      "addressCountry": SITE_CONFIG.address1.country
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": SITE_CONFIG.schedule.weekdays,
      "opens": SITE_CONFIG.schedule.opens,
      "closes": SITE_CONFIG.schedule.closes
    },
    "sameAs": [SITE_CONFIG.telegram, SITE_CONFIG.address1.mapsUrl]
  });

  // 2. FAQPage
  if (Array.isArray(faqList) && faqList.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "mainEntity": faqList.map((item) => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    });
  }

  // 3. Person
  graph.push({
    "@type": "Person",
    "name": SITE_CONFIG.owner.fullName,
    "jobTitle": SITE_CONFIG.owner.jobTitle,
    "url": SITE_CONFIG.url,
    "image": `${SITE_CONFIG.url}${SITE_CONFIG.owner.photo}`,
    "worksFor": { "@id": `${SITE_CONFIG.url}/#business` }
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
}
