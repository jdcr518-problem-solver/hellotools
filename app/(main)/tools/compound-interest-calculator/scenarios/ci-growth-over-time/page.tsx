import React from 'react';
import { Metadata } from 'next';
import CiGrowthOverTimeView from '@/components/scenarios/CiGrowthOverTimeView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/compound-interest-calculator/scenarios/ci-growth-over-time';

export const metadata: Metadata = {
  title: 'How a Lump-Sum Investment Grows Over Time',
  description:
    
    "See how $10,000 at 7% compounded monthly grows over 5, 10, 15, and 20 years with step-by-step math and a clear growth comparison table.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Will a Lump-Sum Investment Grow Over Time?',
    description:
      'Worked compound interest example: $10,000 at 7% compounded monthly over 5–20 years. Understand how time and compounding drive exponential growth.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Lump-sum investment growth over time',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How a Lump-Sum Investment Grows Over Time',
    description:
      'See how $10,000 at 7% compounded monthly grows over 5, 10, 15, and 20 years with step-by-step math and a clear growth comparison table.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function CiGrowthOverTimePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"compound-interest-calculator"}
        toolName={"Compound Interest Calculator"}
        scenarioPath={"/tools/compound-interest-calculator/scenarios/ci-growth-over-time"}
        pageName={"How Much Will a Lump-Sum Investment Grow Over Time?"}
        faqs={[
          {
            "q": "Does this calculation match the HelloTools Compound Interest Calculator?",
            "a": "Yes. This page uses the same formula — A = P × (1 + r/n)^(n×t) — and the same rounding to the nearest cent as the live calculator. You can verify any row by entering the matching values in the calculator."
          },
          {
            "q": "Is 7% a realistic interest rate?",
            "a": "The 7% nominal annual rate is used purely as a fixed example to illustrate how growth scales over time. It is not a recommendation or forecast. Savings accounts, fixed deposits, bonds, and equity indices all have different expected rates with different risk profiles."
          },
          {
            "q": "What happens if I add money every month instead of investing a lump sum?",
            "a": "The HelloTools Compound Interest Calculator shown on this site calculates lump-sum growth. If you want to model regular monthly contributions, you would need a separate calculation (each contribution effectively becomes its own lump sum compounded for a different remaining period)."
          },
          {
            "q": "Why does interest grow faster in later years?",
            "a": "Because interest is credited to your balance each period, and the next period's interest is calculated on the larger balance. In the early years the balance is close to the original principal; by year 15 you are earning 7% on a balance nearly three times the original deposit."
          },
          {
            "q": "How does this differ from the inflation-adjusted scenario?",
            "a": "This scenario shows the nominal (face-value) balance — the number of dollars you would have. The inflation-adjusted scenario shows what those dollars can actually buy, after accounting for rising prices. See the inflation scenario for more detail."
          }
        ]}
      />
      <CiGrowthOverTimeView locale="en" />
    </>
  );
}
