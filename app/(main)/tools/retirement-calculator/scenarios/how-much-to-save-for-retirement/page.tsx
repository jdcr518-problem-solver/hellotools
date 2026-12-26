import React from 'react';
import { Metadata } from 'next';
import RetirementNestEggView from '@/components/scenarios/RetirementNestEggView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/retirement-calculator/scenarios/how-much-to-save-for-retirement';

export const metadata: Metadata = {
  title: 'How Much Do I Need to Save for Retirement?',
  description:
    
    "Project your retirement nest egg across monthly savings of $100 to $750 starting with $5,000 at a 7% annual return over 35 years.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Do I Need to Save for Retirement?',
    description:
      'Worked retirement savings calculations comparing monthly contributions of $100, $200, $300, $500, and $750 over 35 years at 7% annual return.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Retirement nest egg calculations',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Do I Need to Save for Retirement?',
    description:
      'Project your retirement nest egg across monthly savings of $100 to $750 starting with $5,000 at a 7% annual return over 35 years.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchToSaveForRetirementPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"retirement-calculator"}
        toolName={"Retirement Savings Calculator"}
        scenarioPath={"/tools/retirement-calculator/scenarios/how-much-to-save-for-retirement"}
        pageName={"How Much Do I Need to Save for Retirement? Scenarios & Calculations"}
        faqs={[
          {
            "q": "What does \"nominal nest egg\" mean?",
            "a": "A nominal value is the actual dollar amount shown at face value, without adjusting for inflation. The calculator projects the number of dollars you will have at retirement age—not the equivalent purchasing power in today's money. Inflation will reduce how much those dollars can actually buy."
          },
          {
            "q": "Does the calculator include Social Security or pension income?",
            "a": "No. The Retirement Savings Calculator focuses exclusively on personal savings growth from your current balance and monthly contributions. Social Security benefits, pension income, employer matches, or other income sources are not factored in."
          },
          {
            "q": "Is 7% a realistic annual return rate?",
            "a": "A 7% nominal annual return is a commonly cited long-term average for diversified equity portfolios, based on historical US stock market performance. However, actual returns are not guaranteed, vary significantly year to year, and depend on the asset mix chosen. You can adjust the return rate in the calculator to test different scenarios."
          },
          {
            "q": "Why does compound growth make up such a large share of the final balance?",
            "a": "Over a 35-year horizon, each dollar deposited early has decades to multiply. Because interest earns interest on itself every month, the growth accelerates significantly over long periods. This is why starting earlier—even with the same monthly amount—produces dramatically larger results."
          },
          {
            "q": "Does a higher contribution always beat a higher return rate?",
            "a": "Not necessarily. At shorter time horizons, a higher contribution amount has a proportionally larger effect. Over very long horizons (30+ years), return rate differences have an exponential impact. Both levers matter, and you can compare their effects directly in the main Retirement Savings Calculator."
          }
        ]}
      />
      <RetirementNestEggView locale="en" />
    </>
  );
}
