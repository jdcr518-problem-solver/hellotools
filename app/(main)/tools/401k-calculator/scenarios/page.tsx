import React from 'react';
import { Metadata } from 'next';
import FourOhOneKScenariosHubView from '@/components/scenarios/FourOhOneKScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/401k-calculator/scenarios';

export const metadata: Metadata = {
  title: '401(k) Calculator Scenarios & Examples',
  description:
    'Explore practical 401(k) retirement scenarios showing how employer matching, contribution rates, and time horizons shape your ending balance.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: '401(k) Calculator Scenarios and Practical Examples',
    description:
      'Explore practical 401(k) retirement scenarios to analyze how employer matching formulas, contribution rates, compounding horizons, and annual returns affect your ending balance.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: '401(k) Calculator Scenarios and Practical Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '401(k) Calculator Scenarios & Examples',
    description:
      'Explore practical 401(k) retirement scenarios showing how employer matching, contribution rates, and time horizons shape your ending balance.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FourOhOneKScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"401k-calculator"}
        toolName={"401(k) Calculator"}
        scenarioPath={"/tools/401k-calculator/scenarios"}
      />
      <FourOhOneKScenariosHubView locale="en" />
    </>
  );
}
