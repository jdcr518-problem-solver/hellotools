import React from 'react';
import { Metadata } from 'next';
import CompoundInterestScenariosHubView from '@/components/scenarios/CompoundInterestScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/compound-interest-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Compound Interest Scenarios & Examples',
  description:
    'Explore worked compound interest scenarios: lump-sum growth, compounding frequency, and inflation impact with step-by-step calculations.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Compound Interest Calculator Scenarios and Examples',
    description:
      'See worked examples of how principal, interest rate, compounding frequency, and time horizon drive very different compound-growth outcomes.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Compound Interest Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compound Interest Scenarios & Examples',
    description:
      'Explore worked compound interest scenarios: lump-sum growth, compounding frequency, and inflation impact with step-by-step calculations.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function CompoundInterestScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"compound-interest-calculator"}
        toolName={"Compound Interest Calculator"}
        scenarioPath={"/tools/compound-interest-calculator/scenarios"}
      />
      <CompoundInterestScenariosHubView locale="en" />
    </>
  );
}
