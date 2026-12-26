import React from 'react';
import { Metadata } from 'next';
import AprLoanComparisonView from '@/components/scenarios/AprLoanComparisonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/apr-calculator/scenarios/comparing-two-loans-using-apr';

export const metadata: Metadata = {
  title: 'Comparing Two Loans Using APR',
  description:
    'Compare loan offers with different stated rates and upfront fees. Learn how to spot the lowest true borrowing cost and break-even point.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Comparing Two Loans Using APR',
    description:
      'Compare loan offers with different stated interest rates and upfront fees. Learn how to identify the true lowest-cost borrowing option and calculate break-even horizons.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Comparing Two Loans Using APR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Comparing Two Loans Using APR',
    description:
      'Compare loan offers with different stated rates and upfront fees. Learn how to spot the lowest true borrowing cost and break-even point.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function ComparingTwoLoansUsingAprPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"apr-calculator"}
        toolName={"APR Calculator"}
        scenarioPath={"/tools/apr-calculator/scenarios/comparing-two-loans-using-apr"}
        pageName={"Comparing Two Loans Using APR — HelloTools"}
        faqs={[
          {
            "q": "Should I always pick the loan with the lowest APR?",
            "a": "If you intend to hold the loan for its complete contractual term, the loan with the lowest APR will deliver the lowest total cost of borrowing. However, if you plan to pay off or refinance early, a zero-fee loan with a slightly higher APR may be cheaper because you avoid non-refundable upfront charges."
          },
          {
            "q": "Can two loans with the same interest rate have different APRs?",
            "a": "Yes. If Loan 1 charges a 2% origination fee and Loan 2 charges zero fees, both may share a 6.00% note rate, but Loan 1 will have a higher APR due to the upfront fee."
          },
          {
            "q": "Why do lenders offer low rate loans with high fees?",
            "a": "Lenders use lower stated interest rates in marketing headlines to attract borrowers who sort by interest rate. Upfront fees allow the lender to collect revenue immediately on day one regardless of when the loan is paid off."
          },
          {
            "q": "Does loan comparison differ for mortgages versus personal loans?",
            "a": "The mathematical principle is identical. However, mortgages involve significantly more third-party settlement costs (title, appraisal, escrow) that may or may not be included in statutory APR disclosures depending on jurisdiction, whereas personal loans typically only have an origination fee."
          }
        ]}
      />
      <AprLoanComparisonView locale="en" />
    </>
  );
}
