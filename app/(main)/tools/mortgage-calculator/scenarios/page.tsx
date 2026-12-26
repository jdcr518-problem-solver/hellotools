import React from 'react';
import { Metadata } from 'next';
import MortgageScenariosHubView from '@/components/scenarios/MortgageScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/mortgage-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Mortgage Calculator Scenarios and Examples',
  description:
    'Explore worked mortgage scenarios: home affordability, 15-year vs. 30-year terms, and how larger down payments cut PMI and total interest.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Mortgage Calculator Scenarios and Examples',
    description:
      'Explore worked mortgage examples demonstrating the impact of home price, down payment, loan term, and interest rate on monthly payments and total interest.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mortgage Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mortgage Calculator Scenarios and Examples',
    description:
      'Explore worked mortgage scenarios: home affordability, 15-year vs. 30-year terms, and how larger down payments cut PMI and total interest.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function MortgageScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"mortgage-calculator"}
        toolName={"Mortgage Calculator"}
        scenarioPath={"/tools/mortgage-calculator/scenarios"}
      />
      <MortgageScenariosHubView locale="en" />
    </>
  );
}
