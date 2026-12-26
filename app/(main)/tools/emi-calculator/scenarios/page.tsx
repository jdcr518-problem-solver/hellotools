import React from 'react';
import { Metadata } from 'next';
import EmiScenariosHubView from '@/components/scenarios/EmiScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';
import { getScenarioHreflangMap } from '@/lib/i18n';

const PATH = '/tools/emi-calculator/scenarios';
const hreflangLanguages = getScenarioHreflangMap(PATH);

export const metadata: Metadata = {
  title: 'EMI Calculator Scenarios and Examples',
  description:
    'Explore practical EMI scenarios: income-based affordability, 3-year vs. 5-year loans, and extra monthly payment savings with worked math.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
    languages: hreflangLanguages,
  },
  openGraph: {
    title: 'EMI Calculator Scenarios and Examples',
    description:
      'See worked examples of how loan amount, interest rate, tenure, income, and extra payments affect your monthly EMI and total interest.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EMI Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EMI Calculator Scenarios and Examples',
    description:
      'Explore practical EMI scenarios: income-based affordability, 3-year vs. 5-year loans, and extra monthly payment savings with worked math.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function EmiScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"emi-calculator"}
        toolName={"EMI / Loan Calculator"}
        scenarioPath={"/tools/emi-calculator/scenarios"}
      />
      <EmiScenariosHubView locale="en" />
    </>
  );
}
