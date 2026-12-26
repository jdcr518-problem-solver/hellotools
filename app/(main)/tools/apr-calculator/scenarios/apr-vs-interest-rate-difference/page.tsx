import React from 'react';
import { Metadata } from 'next';
import AprVsInterestRateView from '@/components/scenarios/AprVsInterestRateView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/apr-calculator/scenarios/apr-vs-interest-rate-difference';

export const metadata: Metadata = {
  title: 'APR vs Interest Rate: What Is the Difference?',
  description:
    'Learn why stated interest rates and APR diverge when upfront fees are charged. See worked numerical examples of how fees and terms impact real borrowing costs.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'APR vs Interest Rate: What Is the Difference?',
    description:
      'Learn why stated interest rates and APR diverge when upfront fees are charged. See worked numerical examples of how fees and terms impact real borrowing costs.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'APR vs Interest Rate: What Is the Difference?',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'APR vs Interest Rate: What Is the Difference?',
    description:
      'Learn why stated interest rates and APR diverge when upfront fees are charged. See worked numerical examples of how fees and terms impact real borrowing costs.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function AprVsInterestRatePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"apr-calculator"}
        toolName={"APR Calculator"}
        scenarioPath={"/tools/apr-calculator/scenarios/apr-vs-interest-rate-difference"}
        pageName={"APR vs Interest Rate: What Is the Difference? — HelloTools"}
        faqs={[
          {
            "q": "Can APR ever be lower than the stated interest rate?",
            "a": "In standard consumer installment loans with positive or zero fees, APR is never lower than the stated rate. It equals the stated rate when upfront fees are $0, and exceeds it whenever positive upfront fees are charged. An APR could technically fall below the note rate only in subsidized transactions with negative fees (lender credits/rebates exceeding total closing costs)."
          },
          {
            "q": "Why does APR assume the loan is held for its full term?",
            "a": "Standard APR formulas assume contractual repayment over the entire agreed schedule. If a borrower pays off a 5-year loan in 2 years, upfront fees have less time to amortize, which substantially raises the effective annualized cost of borrowing."
          },
          {
            "q": "What fees are typically included in APR calculations?",
            "a": "Lender origination fees, discount points, processing charges, and mandatory financing costs are standard inclusions. Ancillary non-financing costs—such as title search, appraisal, credit report fees, or notary charges—depend on loan type and jurisdiction."
          },
          {
            "q": "How does loan duration impact the gap between rate and APR?",
            "a": "Shorter loan durations produce a much larger gap between stated rate and APR for the exact same dollar fee. On a 2-year loan, a $1,000 fee must be absorbed over 24 months, whereas on a 10-year loan, that same fee is spread across 120 months."
          }
        ]}
      />
      <AprVsInterestRateView locale="en" />
    </>
  );
}
