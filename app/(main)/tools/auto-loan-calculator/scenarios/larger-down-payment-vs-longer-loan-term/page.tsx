import React from 'react';
import { Metadata } from 'next';
import AutoLoanDownPaymentVsTermView from '@/components/scenarios/AutoLoanDownPaymentVsTermView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/auto-loan-calculator/scenarios/larger-down-payment-vs-longer-loan-term';

export const metadata: Metadata = {
  title: 'Larger Down Payment vs. Longer Auto Loan Term',
  description:
    'Compare monthly car payments and lifetime interest costs between larger down payments and longer repayment terms (36, 48, 60, and 72 months).',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Larger Down Payment vs Longer Loan Term – Auto Loan Scenarios',
    description:
      'Detailed matrix and worked comparison of auto loan terms versus down payment amounts to demonstrate lifetime interest savings and negative equity risks.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Down Payment vs Loan Term Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Larger Down Payment vs. Longer Auto Loan Term',
    description:
      'Compare monthly car payments and lifetime interest costs between larger down payments and longer repayment terms (36, 48, 60, and 72 months).',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function LargerDownPaymentVsLongerLoanTermPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"auto-loan-calculator"}
        toolName={"Auto Loan Calculator"}
        scenarioPath={"/tools/auto-loan-calculator/scenarios/larger-down-payment-vs-longer-loan-term"}
        pageName={"Larger Down Payment vs Longer Loan Term – Auto Loan Scenarios"}
        faqs={[
          {
            "q": "What is the danger of a 72-month or 84-month auto loan?",
            "a": "Long-term auto loans significantly increase total interest costs and extend the period where you owe more than the vehicle is worth. If the car is totaled or you need to sell before the loan ends, you may have to pay thousands of dollars out of pocket to clear the deficit."
          },
          {
            "q": "How much down payment is recommended for a car loan?",
            "a": "A 20% down payment is ideal for new vehicles to offset initial depreciation and reduce total loan interest. For pre-owned vehicles, 10% to 15% is commonly recommended."
          },
          {
            "q": "Can a higher down payment help me qualify for a lower interest rate?",
            "a": "Yes. Lenders often offer lower APRs to borrowers with higher down payments because a lower loan-to-value (LTV) ratio represents significantly lower risk for the financial institution."
          },
          {
            "q": "Is it better to pay cash or take out a low-interest auto loan?",
            "a": "If you can secure a promotional low-interest rate (e.g. 0% to 3% APR) and invest your surplus cash at a higher guaranteed after-tax return, financing may make sense. However, for rates above 5% to 6%, putting more cash down guarantees a risk-free interest savings."
          }
        ]}
      />
      <AutoLoanDownPaymentVsTermView locale="en" />
    </>
  );
}
