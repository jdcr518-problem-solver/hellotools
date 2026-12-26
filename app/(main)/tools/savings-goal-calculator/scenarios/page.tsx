import React from 'react';
import { Metadata } from 'next';
import SavingsGoalScenariosHubView from '@/components/scenarios/SavingsGoalScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/savings-goal-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Savings Goal Calculator Scenarios and Examples',
  description:
    'Explore worked savings goal scenarios: monthly deposits, time to reach your target, and inflation impacts with step-by-step math.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Savings Goal Calculator Scenarios and Examples',
    description:
      'See worked examples of how starting savings, target amount, monthly deposits, compound interest, and inflation impact your savings timeline.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Savings Goal Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Savings Goal Calculator Scenarios and Examples',
    description:
      'Explore worked savings goal scenarios: monthly deposits, time to reach your target, and inflation impacts with step-by-step math.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function SavingsGoalScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"savings-goal-calculator"}
        toolName={"Savings Goal Calculator"}
        scenarioPath={"/tools/savings-goal-calculator/scenarios"}
      />
      <SavingsGoalScenariosHubView locale="en" />
    </>
  );
}
