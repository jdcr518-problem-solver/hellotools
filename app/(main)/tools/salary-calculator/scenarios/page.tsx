import React from 'react';
import { Metadata } from 'next';
import SalaryScenariosHubView from '@/components/scenarios/SalaryScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/salary-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Salary Calculator Scenarios and Examples',
  description:
    'Explore realistic salary scenarios: convert hourly, monthly, and annual pay, compare gross vs. net income, and plan targeted savings.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Salary Calculator Scenarios and Examples',
    description:
      'Explore realistic wage and salary scenarios to see how hourly, monthly, and annual wages convert, understand gross versus take-home pay, and establish targeted savings plans.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Salary Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Salary Calculator Scenarios and Examples',
    description:
      'Explore realistic salary scenarios: convert hourly, monthly, and annual pay, compare gross vs. net income, and plan targeted savings.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function SalaryScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"salary-calculator"}
        toolName={"Salary Calculator"}
        scenarioPath={"/tools/salary-calculator/scenarios"}
      />
      <SalaryScenariosHubView locale="en" />
    </>
  );
}
