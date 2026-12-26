import React from 'react';
import { Metadata } from 'next';
import RetirementScenariosHubView from '@/components/scenarios/RetirementScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/retirement-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Retirement Savings Scenarios & Examples',
  description:
    'Explore worked retirement scenarios: how much to save, how starting age affects growth, and how inflation changes your future target.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Retirement Savings Calculator Scenarios and Examples',
    description:
      'Worked examples and projections showing how current savings, monthly deposits, time horizon, and inflation interact to build your retirement nest egg.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Retirement Savings Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Retirement Savings Scenarios & Examples',
    description:
      'Explore worked retirement scenarios: how much to save, how starting age affects growth, and how inflation changes your future target.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function RetirementScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"retirement-calculator"}
        toolName={"Retirement Savings Calculator"}
        scenarioPath={"/tools/retirement-calculator/scenarios"}
      />
      <RetirementScenariosHubView locale="en" />
    </>
  );
}
