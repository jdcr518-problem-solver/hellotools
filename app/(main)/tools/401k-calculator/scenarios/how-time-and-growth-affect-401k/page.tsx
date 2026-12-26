import React from 'react';
import { Metadata } from 'next';
import FourOhOneKTimeAndGrowthView from '@/components/scenarios/FourOhOneKTimeAndGrowthView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/401k-calculator/scenarios/how-time-and-growth-affect-401k';

export const metadata: Metadata = {
  title: 'How Time & Growth Affect Your 401(k) Balance',
  description:
    'Examine how compound interest accelerates over 20 to 40 years, why starting 10 years earlier doubles your nest egg, and compare results across return rates.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Time and Investment Growth Affect Your 401(k)',
    description:
      'Examine how compound interest accelerates over 20 to 40 years, why starting 10 years earlier doubles your nest egg, and compare results across return rates.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Time and Investment Growth Affect Your 401(k)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Time & Growth Affect Your 401(k) Balance',
    description:
      'Examine how compound interest accelerates over 20 to 40 years, why starting 10 years earlier doubles your nest egg, and compare results across return rates.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FourOhOneKTimeAndGrowthPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"401k-calculator"}
        toolName={"401(k) Calculator"}
        scenarioPath={"/tools/401k-calculator/scenarios/how-time-and-growth-affect-401k"}
        pageName={"How Time and Investment Growth Affect Your 401(k) — HelloTools"}
        faqs={[
          {
            "q": "What is a reasonable annual return assumption for a 401(k)?",
            "a": "Historically, broad stock market benchmarks like the S&P 500 have averaged approximately 10% in nominal annual returns before inflation over long horizons. Many retirement savers use 6% to 8% nominal annual returns to account for diversified asset allocations (stocks and bonds) and fund management expenses."
          },
          {
            "q": "Why does starting 10 years earlier make such a huge difference?",
            "a": "Compounding is exponential. The contributions made in your 20s compound for 35 to 40 years, doubling multiple times. Contributions made in your 40s only have 15 to 20 years to compound, resulting in far fewer doubling cycles before retirement age."
          },
          {
            "q": "How does annual compounding work in the 401(k) Calculator?",
            "a": "The calculator assumes beginning-of-year contributions: each year, your employee elective deferral and employer match are added to the existing balance, and that entire combined sum earns the assumed annual investment return for the year."
          },
          {
            "q": "If I start saving in my 40s, how can I catch up?",
            "a": "While you have fewer years for compound growth to work, you can compensate by increasing your contribution rate (e.g., saving 15% to 20% instead of 6%), using annual raises to bump your savings rate, and taking advantage of IRS catch-up contributions available once you turn age 50."
          }
        ]}
      />
      <FourOhOneKTimeAndGrowthView locale="en" />
    </>
  );
}
