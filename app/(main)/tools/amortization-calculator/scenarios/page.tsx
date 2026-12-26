import React from 'react';
import { Metadata } from 'next';
import AmortizationScenariosHubView from '@/components/scenarios/AmortizationScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/amortization-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Amortization Calculator Scenarios and Examples',
  description:
    'Explore worked amortization scenarios: see how payments shift from interest to principal, rate impacts, and 15-year vs. 30-year loan terms.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Amortization Calculator Scenarios and Examples',
    description:
      'Detailed loan amortization scenarios and worked examples demonstrating payment splits, rate sensitivity, and term comparisons.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Amortization Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amortization Calculator Scenarios and Examples',
    description:
      'Explore worked amortization scenarios: see how payments shift from interest to principal, rate impacts, and 15-year vs. 30-year loan terms.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function AmortizationScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"amortization-calculator"}
        toolName={"Amortization Calculator"}
        scenarioPath={"/tools/amortization-calculator/scenarios"}
      />
      <AmortizationScenariosHubView locale="en" />
    </>
  );
}
