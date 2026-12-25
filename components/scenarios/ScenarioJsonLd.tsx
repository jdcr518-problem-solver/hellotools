import React from 'react';

export interface ScenarioFaqItem {
  q: string;
  a: string;
}

interface ScenarioJsonLdProps {
  toolSlug: string;
  toolName: string;
  scenarioPath: string;
  pageName?: string;
  categorySlug?: string;
  categoryName?: string;
  faqs?: ScenarioFaqItem[];
}

const BASE_URL = 'https://hellotools.net';

export default function ScenarioJsonLd({
  toolSlug,
  toolName,
  scenarioPath,
  pageName,
  categorySlug = 'finance',
  categoryName = 'Finance',
  faqs,
}: ScenarioJsonLdProps) {
  const isHub = !pageName;

  const itemListElement = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: BASE_URL,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: categoryName,
      item: `${BASE_URL}/category/${categorySlug}`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: toolName,
      item: `${BASE_URL}/tools/${toolSlug}`,
    },
    {
      '@type': 'ListItem',
      position: 4,
      name: isHub ? `${toolName} Scenarios` : 'Scenarios',
      item: `${BASE_URL}/tools/${toolSlug}/scenarios`,
    },
  ];

  if (!isHub && pageName) {
    itemListElement.push({
      '@type': 'ListItem',
      position: 5,
      name: pageName,
      item: `${BASE_URL}${scenarioPath}`,
    });
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement,
  };

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.a,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
