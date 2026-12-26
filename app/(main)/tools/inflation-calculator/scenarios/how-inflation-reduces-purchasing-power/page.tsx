import React from 'react';
import { Metadata } from 'next';
import InflationPurchasingPowerView from '@/components/scenarios/InflationPurchasingPowerView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/inflation-calculator/scenarios/how-inflation-reduces-purchasing-power';

export const metadata: Metadata = {
  title: 'How Inflation Reduces Purchasing Power',
  description:
    'Learn how persistent annual inflation erodes the real buying power of a fixed dollar amount over 5 to 30 years with verified worked examples.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Inflation Reduces Purchasing Power: Real vs Nominal Value',
    description:
      'Learn how persistent annual inflation erodes the real buying power of a fixed dollar amount over 5 to 30 years with verified worked examples.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Inflation Reduces Purchasing Power',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Inflation Reduces Purchasing Power',
    description:
      'Learn how persistent annual inflation erodes the real buying power of a fixed dollar amount over 5 to 30 years with verified worked examples.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function InflationPurchasingPowerPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"inflation-calculator"}
        toolName={"Inflation Calculator"}
        scenarioPath={"/tools/inflation-calculator/scenarios/how-inflation-reduces-purchasing-power"}
        pageName={"How Inflation Reduces Purchasing Power: Real vs Nominal Value — HelloTools"}
        faqs={[
          {
            "q": "What does purchasing power mean in simple terms?",
            "a": "Purchasing power is the quantity of goods or services that one unit of currency can buy. When inflation causes general price levels to rise, each dollar buys fewer items, meaning its purchasing power declines."
          },
          {
            "q": "Why is purchasing power different from equivalent future cost?",
            "a": "Equivalent future cost asks: \"How much will $10,000 of today’s goods cost in 10 years?\" (Answer: $13,439.16 at 3%). Purchasing power asks: \"What will a fixed $10,000 in cash buy in 10 years in today’s dollars?\" (Answer: $7,440.94). Both use the same underlying compound growth rate but evaluate opposite perspectives."
          },
          {
            "q": "Does this projection account for fluctuations in CPI from year to year?",
            "a": "No. Projection mode assumes a constant, uniform annual inflation rate across the entire duration. In real-world economies, annual inflation rates fluctuate from year to year. Historical calculations in our tool reflect actual BLS CPI-U changes."
          },
          {
            "q": "Can negative inflation (deflation) increase purchasing power?",
            "a": "Yes. Deflation occurs when average price levels decrease (a negative inflation rate). Under deflation, purchasing power increases over time because the same nominal dollar buys more goods in the future."
          }
        ]}
      />
      <InflationPurchasingPowerView locale="en" />
    </>
  );
}
