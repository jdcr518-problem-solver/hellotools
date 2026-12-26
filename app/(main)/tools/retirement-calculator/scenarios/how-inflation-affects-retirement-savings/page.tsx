import React from 'react';
import { Metadata } from 'next';
import RetirementInflationView from '@/components/scenarios/RetirementInflationView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/retirement-calculator/scenarios/how-inflation-affects-retirement-savings';

export const metadata: Metadata = {
  title: 'How Inflation Affects Retirement Savings',
  description:
    'See how 3% annual inflation erodes purchasing power over 20 to 40 years, comparing nominal retirement balances with real adjusted wealth.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Inflation Changes Your Retirement Savings Target',
    description:
      'Explore the gap between nominal retirement calculator projections and real purchasing power over multi-decade retirement timelines.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Inflation impact on retirement savings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Inflation Affects Retirement Savings',
    description:
      'See how 3% annual inflation erodes purchasing power over 20 to 40 years, comparing nominal retirement balances with real adjusted wealth.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowInflationAffectsRetirementSavingsPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"retirement-calculator"}
        toolName={"Retirement Savings Calculator"}
        scenarioPath={"/tools/retirement-calculator/scenarios/how-inflation-affects-retirement-savings"}
        pageName={"How Inflation Changes Your Retirement Savings Target | Real vs Nominal"}
        faqs={[
          {
            "q": "Does the Retirement Savings Calculator allow me to input an inflation rate?",
            "a": "The current calculator operates on a nominal return basis. You can simulate inflation by entering a \"real return\" rate (such as 4% instead of 7%), which produces an inflation-adjusted nest egg estimate."
          },
          {
            "q": "What is the historical average inflation rate?",
            "a": "In the US and many developed markets, long-term consumer price inflation has historically averaged around 2.5% to 3.5% per year, though specific periods can experience higher or lower rates."
          },
          {
            "q": "Where can I check historical and projected inflation numbers?",
            "a": "You can explore historical CPI data and project future purchasing power changes with the HelloTools Inflation Calculator."
          },
          {
            "q": "Why does cash lose value faster than an investment portfolio?",
            "a": "Cash kept in low-interest accounts typically earns less than inflation, losing real purchasing power each year. A diversified portfolio yielding 7% outperforms a 3% inflation rate, creating real growth."
          }
        ]}
      />
      <RetirementInflationView locale="en" />
    </>
  );
}
