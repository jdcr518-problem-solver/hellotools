import React from 'react';
import { Metadata } from 'next';
import TaxScenariosHubView from '@/components/scenarios/TaxScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/tax-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Tax Calculator Scenarios and Practical Examples',
  description:
    'Explore realistic tax scenarios: how progressive brackets work, gross vs. taxable income, and how deductions lower estimated federal tax.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Tax Calculator Scenarios and Practical Examples',
    description:
      'Explore realistic tax scenarios to understand how progressive brackets work, compare gross versus taxable income, and see how deductions reduce your estimated federal tax.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Tax Calculator Scenarios and Practical Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tax Calculator Scenarios and Practical Examples',
    description:
      'Explore realistic tax scenarios: how progressive brackets work, gross vs. taxable income, and how deductions lower estimated federal tax.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function TaxScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"tax-calculator"}
        toolName={"Tax Calculator"}
        scenarioPath={"/tools/tax-calculator/scenarios"}
      />
      <TaxScenariosHubView locale="en" />
    </>
  );
}
