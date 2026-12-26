import React from 'react';
import { Metadata } from 'next';
import CiInflationAdjustedView from '@/components/scenarios/CiInflationAdjustedView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/compound-interest-calculator/scenarios/ci-inflation-adjusted-returns';

export const metadata: Metadata = {
  title: 'Inflation-Adjusted Compound Interest Returns',
  description:
    
    "Compare nominal value vs. real purchasing power with a worked example: $10,000 at 7% over 20 years adjusted for 3% annual inflation.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Inflation Changes the Future Value of Your Money',
    description:
      'Nominal vs. real value of $10,000 at 7% over 20 years with 3% inflation — what your money buys vs. what the account shows.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How inflation affects compound interest future value',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inflation-Adjusted Compound Interest Returns',
    description:
      'Compare nominal value vs. real purchasing power with a worked example: $10,000 at 7% over 20 years adjusted for 3% annual inflation.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function CiInflationAdjustedPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"compound-interest-calculator"}
        toolName={"Compound Interest Calculator"}
        scenarioPath={"/tools/compound-interest-calculator/scenarios/ci-inflation-adjusted-returns"}
        pageName={"How Inflation Changes the Future Value of Your Money"}
        faqs={[
          {
            "q": "Does the Compound Interest Calculator include an inflation adjustment?",
            "a": "The main calculator shows the nominal future balance. This scenario page separately illustrates how to apply a standard inflation-deflation step. To see the real value, take the calculator's output and divide it by (1 + your assumed inflation rate)^years."
          },
          {
            "q": "What inflation rate should I use?",
            "a": "The 3% rate in this example is illustrative — a rough historical average for developed economies. Actual future inflation is uncertain. For planning purposes you may want to run the calculation with a range of inflation assumptions (e.g. 2%, 3%, 5%) to understand sensitivity."
          },
          {
            "q": "What if my investment return is lower than inflation?",
            "a": "If your nominal return is below the inflation rate, your real purchasing power declines over time — even though your nominal account balance grows. For example, a 2% nominal return with 3% inflation means you are losing purchasing power at approximately 1% per year."
          },
          {
            "q": "Is 7% a realistic investment return?",
            "a": "The 7% nominal annual rate is used as a round illustrative number only. It is not a recommendation or guarantee. Actual returns on savings accounts, bonds, stocks, or other assets vary widely and are not predictable. Always consult a licensed financial adviser for personal investment decisions."
          },
          {
            "q": "How does inflation affect compound interest in practice?",
            "a": "Both inflation and compound interest are exponential processes — they work in opposite directions on purchasing power. A higher investment return helps offset inflation, but whether your money \"beats\" inflation depends on the difference between the two rates over the investment horizon."
          }
        ]}
      />
      <CiInflationAdjustedView locale="en" />
    </>
  );
}
