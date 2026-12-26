import React from 'react';
import { Metadata } from 'next';
import Mortgage15Vs30YearView from '@/components/scenarios/Mortgage15Vs30YearView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/mortgage-calculator/scenarios/15-year-vs-30-year-mortgage';

export const metadata: Metadata = {
  title: '15-Year vs. 30-Year Mortgage Comparison',
  description:
    'Compare 15-year and 30-year fixed mortgages side by side. See the exact difference in monthly payment and discover how much interest a 15-year term saves you.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: '15-Year vs 30-Year Mortgage: Monthly Payment and Total Interest Comparison',
    description:
      'Side-by-side comparison of 15-year and 30-year mortgages with verified payment calculations and interest savings.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: '15-Year vs 30-Year Mortgage Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '15-Year vs. 30-Year Mortgage Comparison',
    description:
      'Compare 15-year and 30-year fixed mortgages side by side. See the exact difference in monthly payment and discover how much interest a 15-year term saves you.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function Mortgage15Vs30YearPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"mortgage-calculator"}
        toolName={"Mortgage Calculator"}
        scenarioPath={"/tools/mortgage-calculator/scenarios/15-year-vs-30-year-mortgage"}
        pageName={"15-Year vs 30-Year Mortgage: Monthly Payment and Total Interest Comparison"}
        faqs={[
          {
            "q": "Why does a 15-year loan save so much interest?",
            "a": "A 15-year mortgage amortizes principal much faster. Because the loan balance shrinks rapidly each month, subsequent monthly interest charges are calculated on a far smaller principal amount over 180 months instead of 360."
          },
          {
            "q": "Do 15-year mortgages usually offer lower interest rates than 30-year mortgages?",
            "a": "In many market conditions, lenders offer lower interest rates on 15-year loans (often 0.5% to 0.75% lower) because the lender is exposed to interest-rate and default risk for a shorter period. This example uses identical rates to isolate the impact of loan duration alone."
          },
          {
            "q": "Can I pay off a 30-year mortgage in 15 years by making extra payments?",
            "a": "Yes. Most standard conventional mortgages have no prepayment penalties. By making extra principal payments on a 30-year loan, you can mimic a 15-year payoff while retaining the flexibility of a lower required monthly payment if an emergency arises."
          },
          {
            "q": "Does property tax or insurance change between a 15-year and 30-year loan?",
            "a": "No. Property taxes and homeowners insurance are based on property valuation and insurance policies, not loan duration. In both scenarios, monthly taxes and insurance remain identical."
          }
        ]}
      />
      <Mortgage15Vs30YearView locale="en" />
    </>
  );
}
