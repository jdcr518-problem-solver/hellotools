import React from 'react';
import { Metadata } from 'next';
import InflationPriceRiseView from '@/components/scenarios/InflationPriceRiseView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/inflation-calculator/scenarios/how-much-will-prices-rise-over-time';

export const metadata: Metadata = {
  title: 'How Much Will Prices Rise Over Time?',
  description:
    'Calculate how current living expenses and product prices increase over multi-year horizons using compound annual inflation modeling.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Will Prices Rise Over Time? Projecting Future Costs',
    description:
      'Calculate how current living expenses and product prices increase over multi-year horizons using compound annual inflation modeling.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Much Will Prices Rise Over Time',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Will Prices Rise Over Time?',
    description:
      'Calculate how current living expenses and product prices increase over multi-year horizons using compound annual inflation modeling.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function InflationPriceRisePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"inflation-calculator"}
        toolName={"Inflation Calculator"}
        scenarioPath={"/tools/inflation-calculator/scenarios/how-much-will-prices-rise-over-time"}
        pageName={"How Much Will Prices Rise Over Time? Projecting Future Costs — HelloTools"}
        faqs={[
          {
            "q": "How does compounding affect inflation projections?",
            "a": "Compounding means that inflation applies not only to the starting baseline cost, but also to every prior year’s accumulated price increase. A 3% annual rate produces a 34.39% increase over 10 years rather than simple 30% (10 × 3%)."
          },
          {
            "q": "What is the difference between simple inflation and cumulative inflation?",
            "a": "Simple inflation would multiply the annual rate by the number of years (e.g. 3% × 10 = 30%). Cumulative compound inflation accounts for price growth on top of price growth: (1 + 0.03)^10 − 1 = 34.39%. The calculator uses exact compound math."
          },
          {
            "q": "Can this calculation be used to estimate future college tuition or medical costs?",
            "a": "Yes, as a broad mathematical baseline. However, keep in mind that specific sectors like higher education, housing, and healthcare have historically experienced price inflation rates higher than the general Consumer Price Index."
          },
          {
            "q": "What assumptions are built into this price projection model?",
            "a": "The model assumes a constant annual inflation rate compounded yearly. It does not account for temporary macroeconomic spikes, supply chain disruptions, taxes, or local geographical cost differences."
          }
        ]}
      />
      <InflationPriceRiseView locale="en" />
    </>
  );
}
