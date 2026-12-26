import React from 'react';
import { Metadata } from 'next';
import InflationScenariosHubView from '@/components/scenarios/InflationScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/inflation-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Inflation Calculator Scenarios & Examples',
  description:
    'Explore practical inflation scenarios to measure purchasing power erosion, project multi-year price growth, and adjust future savings goals.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Inflation Calculator Scenarios and Practical Examples',
    description:
      'Explore practical inflation scenarios to understand purchasing power erosion, project multi-year price increases, and calculate inflation-adjusted savings goals.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Inflation Calculator Scenarios and Practical Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inflation Calculator Scenarios & Examples',
    description:
      'Explore practical inflation scenarios to measure purchasing power erosion, project multi-year price growth, and adjust future savings goals.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function InflationScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"inflation-calculator"}
        toolName={"Inflation Calculator"}
        scenarioPath={"/tools/inflation-calculator/scenarios"}
      />
      <InflationScenariosHubView locale="en" />
    </>
  );
}
