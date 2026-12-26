import React from 'react';
import { Metadata } from 'next';
import EmiTenureComparisonView from '@/components/scenarios/EmiTenureComparisonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';
import { getScenarioHreflangMap } from '@/lib/i18n';

const PATH = '/tools/emi-calculator/scenarios/emi-3-year-vs-5-year';
const hreflangLanguages = getScenarioHreflangMap(PATH);

export const metadata: Metadata = {
  title: '3-Year vs. 5-Year Loan: EMI & Interest',
  description:
    'Side-by-side comparison of a 3-year and 5-year loan on the same $10,000 principal at 8% p.a. See the exact difference in monthly EMI and total interest paid.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
    languages: hreflangLanguages,
  },
  openGraph: {
    title: '3-Year vs 5-Year Loan: Monthly EMI and Total Interest Compared',
    description:
      'Compare monthly EMI and total interest for a 3-year and 5-year loan on the same principal. Worked example with a comparison table.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: '3-year vs 5-year loan comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '3-Year vs. 5-Year Loan: EMI & Interest',
    description:
      "Side-by-side comparison of a 3-year and 5-year loan on the same $10,000 principal at 8% p.a. See the exact difference in monthly EMI and total interest paid.",
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function Emi3YearVs5YearPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"emi-calculator"}
        toolName={"EMI / Loan Calculator"}
        scenarioPath={"/tools/emi-calculator/scenarios/emi-3-year-vs-5-year"}
        pageName={"3-Year vs 5-Year Loan: Monthly EMI and Total Interest Compared"}
        faqs={[
          {
            "q": "Why does the 5-year loan cost more in total even though the monthly payment is lower?",
            "a": "With a longer tenure, the outstanding principal stays unpaid for more months, accumulating interest over a longer timeframe."
          },
          {
            "q": "Is a shorter loan always better?",
            "a": "Not necessarily. If the higher monthly EMI strains your budget and prevents savings or emergency funds, a 5-year loan may be safer."
          },
          {
            "q": "How does the interest rate affect this comparison?",
            "a": "Higher rates widen the cost difference dramatically. At 12–15%, the extra interest on a 5-year term is much steeper."
          },
          {
            "q": "Can I choose 5 years and prepay earlier?",
            "a": "Yes, if your lender allows prepayments without penalties, you can keep the flexibility of a low mandatory EMI while prepaying when possible."
          }
        ]}
      />
      <EmiTenureComparisonView locale="en" />
    </>
  );
}
