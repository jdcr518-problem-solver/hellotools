import React from 'react';
import { Metadata } from 'next';
import EvCostScenariosHubView from '@/components/scenarios/EvCostScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/ev-cost-calculator/scenarios';

export const metadata: Metadata = {
  title: 'EV vs. Gas Cost Scenarios & Examples',
  description:
    'Explore worked EV vs. gas cost scenarios: compare 10,000 miles annually, electricity rate sensitivity, and fuel price savings gaps.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'EV Charging vs Gas Cost Calculator Scenarios and Examples',
    description:
      'Compare electric vehicle charging costs versus gasoline expenses across annual mileage tiers, electric utility rates, and pump prices.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EV Charging vs Gas Cost Calculator Scenarios',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EV vs. Gas Cost Scenarios & Examples',
    description:
      'Explore worked EV vs. gas cost scenarios: compare 10,000 miles annually, electricity rate sensitivity, and fuel price savings gaps.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function EvCostScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"ev-cost-calculator"}
        toolName={"EV Charging vs Gas Cost Calculator"}
        scenarioPath={"/tools/ev-cost-calculator/scenarios"}
      />
      <EvCostScenariosHubView locale="en" />
    </>
  );
}
