import React from 'react';
import { Metadata } from 'next';
import AprScenariosHubView from '@/components/scenarios/AprScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/apr-calculator/scenarios';

export const metadata: Metadata = {
  title: 'APR Calculator Scenarios and Examples',
  description:
    'Explore borrowing scenarios showing how interest rate, upfront fees, loan amount, and term shape your estimated APR and total repayment cost.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'APR Calculator Scenarios and Examples',
    description:
      'Explore realistic borrowing scenarios to see how interest rate, upfront fees, loan amount, and loan term affect your estimated annual percentage rate (APR) and total repayment cost.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'APR Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APR Calculator Scenarios and Examples',
    description:
      'Explore borrowing scenarios showing how interest rate, upfront fees, loan amount, and term shape your estimated APR and total repayment cost.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function AprScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"apr-calculator"}
        toolName={"APR Calculator"}
        scenarioPath={"/tools/apr-calculator/scenarios"}
      />
      <AprScenariosHubView locale="en" />
    </>
  );
}
