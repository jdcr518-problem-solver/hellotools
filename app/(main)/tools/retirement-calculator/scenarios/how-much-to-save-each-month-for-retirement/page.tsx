import React from 'react';
import { Metadata } from 'next';
import RetirementTimeHorizonView from '@/components/scenarios/RetirementTimeHorizonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/retirement-calculator/scenarios/how-much-to-save-each-month-for-retirement';

export const metadata: Metadata = {
  title: 'Monthly Retirement Savings by Starting Age',
  description:
    'Compare projected retirement balances when saving $300/month starting at ages 25, 30, 35, 40, and 45 to see the power of starting early.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Should I Save Each Month for Retirement?',
    description:
      'Worked examples demonstrating how starting age impacts compound interest and final retirement wealth with $300 monthly savings at 7% return.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Monthly retirement savings and starting age comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Monthly Retirement Savings by Starting Age',
    description:
      'Compare projected retirement balances when saving $300/month starting at ages 25, 30, 35, 40, and 45 to see the power of starting early.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchToSaveEachMonthForRetirementPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"retirement-calculator"}
        toolName={"Retirement Savings Calculator"}
        scenarioPath={"/tools/retirement-calculator/scenarios/how-much-to-save-each-month-for-retirement"}
        pageName={"How Much Should I Save Each Month for Retirement? Age & Horizon Guide"}
        faqs={[
          {
            "q": "What if I want to retire earlier than age 65?",
            "a": "Retiring earlier shortens the compounding timeframe and lengthens the drawdown period. In the calculator, you can lower the retirement age input to immediately see the revised nest egg."
          },
          {
            "q": "Can I increase my monthly contribution as my salary grows?",
            "a": "Yes. The calculator uses a fixed monthly deposit, but in reality, raising contributions over time helps compensate for a later start or accelerates your timeline."
          },
          {
            "q": "Are returns credited monthly or annually in this model?",
            "a": "The retirement utility compounds interest on a monthly basis using the formula r = annualRate / 12 / 100, matching regular monthly deposit timing."
          },
          {
            "q": "How does starting age affect the share of interest vs. contributions?",
            "a": "At age 25, compound interest accounts for over 80% of the final balance. At age 45, interest accounts for roughly 56%, meaning late starters must supply a much larger share from direct contributions."
          }
        ]}
      />
      <RetirementTimeHorizonView locale="en" />
    </>
  );
}
