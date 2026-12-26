import React from 'react';
import { Metadata } from 'next';
import NetWorthScenariosHubView from '@/components/scenarios/NetWorthScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/net-worth-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Net Worth Calculator Scenarios & Examples',
  description:
    'Explore practical net worth scenarios showing how assets, mortgages, student loans, and cash savings shape your personal balance sheet.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Net Worth Calculator Scenarios and Practical Examples',
    description:
      'Explore practical net worth scenarios to analyze how asset accumulation, mortgage liabilities, student debt, and cash savings determine your personal balance sheet.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Net Worth Calculator Scenarios and Practical Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Net Worth Calculator Scenarios & Examples',
    description:
      'Explore practical net worth scenarios showing how assets, mortgages, student loans, and cash savings shape your personal balance sheet.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function NetWorthScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"net-worth-calculator"}
        toolName={"Net Worth Calculator"}
        scenarioPath={"/tools/net-worth-calculator/scenarios"}
      />
      <NetWorthScenariosHubView locale="en" />
    </>
  );
}
