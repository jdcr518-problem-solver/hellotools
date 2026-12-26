import React from 'react';
import { Metadata } from 'next';
import AutoLoanScenariosHubView from '@/components/scenarios/AutoLoanScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/auto-loan-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Auto Loan Calculator Scenarios and Examples',
  description:
    'Explore worked auto loan scenarios: estimate vehicle affordability, compare down payment vs. loan term, and see trade-in sales tax savings.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Auto Loan Calculator Scenarios and Examples',
    description:
      'Explore worked auto loan examples demonstrating the impact of vehicle price, down payment, trade-in value, loan term, and APR on monthly car payments.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Auto Loan Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Auto Loan Calculator Scenarios and Examples',
    description:
      'Explore worked auto loan scenarios: estimate vehicle affordability, compare down payment vs. loan term, and see trade-in sales tax savings.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function AutoLoanScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"auto-loan-calculator"}
        toolName={"Auto Loan Calculator"}
        scenarioPath={"/tools/auto-loan-calculator/scenarios"}
      />
      <AutoLoanScenariosHubView locale="en" />
    </>
  );
}
