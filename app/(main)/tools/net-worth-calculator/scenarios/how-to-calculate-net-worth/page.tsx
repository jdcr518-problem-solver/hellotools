import React from 'react';
import { Metadata } from 'next';
import NetWorthCalculationBasicsView from '@/components/scenarios/NetWorthCalculationBasicsView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/net-worth-calculator/scenarios/how-to-calculate-net-worth';

export const metadata: Metadata = {
  title: 'How to Calculate Net Worth Step-by-Step',
  description:
    'Learn how to calculate your personal net worth by listing liquid and fixed assets, subtracting all outstanding debt liabilities, and checking your debt ratio.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How to Calculate Your Net Worth — Step-by-Step Guide',
    description:
      'Learn how to calculate your personal net worth by listing liquid and fixed assets, subtracting all outstanding debt liabilities, and checking your debt ratio.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How to Calculate Your Net Worth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Calculate Net Worth Step-by-Step',
    description:
      'Learn how to calculate your personal net worth by listing liquid and fixed assets, subtracting all outstanding debt liabilities, and checking your debt ratio.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowToCalculateNetWorthPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"net-worth-calculator"}
        toolName={"Net Worth Calculator"}
        scenarioPath={"/tools/net-worth-calculator/scenarios/how-to-calculate-net-worth"}
        pageName={"How to Calculate Your Net Worth — Step-by-Step Guide — HelloTools"}
        faqs={[
          {
            "q": "How often should I recalculate my personal net worth?",
            "a": "Most financial planners recommend recalculating your net worth quarterly or annually. Checking too frequently (such as daily or weekly) introduces noise from stock market volatility and routine paycheck deposit timing that does not reflect underlying financial progress."
          },
          {
            "q": "Should I list my vehicle at purchase price or resale value?",
            "a": "Always list vehicles at their current private-party or trade-in market resale value (such as Kelley Blue Book values), rather than the original sticker price. Vehicles are rapidly depreciating assets, and entering purchase price overstates your true balance sheet equity."
          },
          {
            "q": "Can your net worth be negative?",
            "a": "Yes. If your total liabilities (such as high student loan debt, auto loans, or credit card balances) exceed the market value of your total assets, your net worth will be negative. This is common among recent university graduates and young professionals entering the workforce."
          },
          {
            "q": "Does a high net worth guarantee good cash flow?",
            "a": "Not necessarily. An individual can have a substantial net worth tied up in illiquid assets (such as real estate or private business equity) while still experiencing tight monthly cash flow if liquid bank reserves are low. Net worth reflects wealth accumulation, not monthly cash liquidity."
          }
        ]}
      />
      <NetWorthCalculationBasicsView locale="en" />
    </>
  );
}
