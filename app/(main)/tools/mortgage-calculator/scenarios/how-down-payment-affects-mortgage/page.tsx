import React from 'react';
import { Metadata } from 'next';
import MortgageDownPaymentView from '@/components/scenarios/MortgageDownPaymentView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/mortgage-calculator/scenarios/how-down-payment-affects-mortgage';

export const metadata: Metadata = {
  title: 'How Down Payment Size Affects Your Mortgage',
  description:
    'Compare 5%, 10%, 15%, and 20% down payments on a $300k home. See how 20% eliminates PMI fees, lowers monthly payments, and saves over $37,000 in interest.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Does a Larger Down Payment Change Your Mortgage? – Down Payment Analysis',
    description:
      'Detailed breakdown of down payment tiers: discover how increasing upfront equity removes PMI and drastically reduces mortgage interest.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mortgage Down Payment Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Down Payment Size Affects Your Mortgage',
    description:
      'Compare 5%, 10%, 15%, and 20% down payments on a $300k home. See how 20% eliminates PMI fees, lowers monthly payments, and saves over $37,000 in interest.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowDownPaymentAffectsMortgagePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"mortgage-calculator"}
        toolName={"Mortgage Calculator"}
        scenarioPath={"/tools/mortgage-calculator/scenarios/how-down-payment-affects-mortgage"}
        pageName={"How Does a Larger Down Payment Change Your Mortgage? – Down Payment Analysis"}
        faqs={[
          {
            "q": "What is Private Mortgage Insurance (PMI) and why does 20% remove it?",
            "a": "PMI is insurance that protects the lender if you stop making mortgage payments. Lenders consider loans with less than 20% equity riskier, so they charge an annual PMI premium (typically 0.5%–1.5% of the loan amount). Reaching 20% equity removes this requirement on conventional loans."
          },
          {
            "q": "Can PMI be removed after buying a home with less than 20% down?",
            "a": "Yes. On conventional loans, homeowners can request PMI cancellation once scheduled amortization or extra principal payments bring the remaining loan balance down to 80% of the original home value."
          },
          {
            "q": "Should I drain all my savings to reach a 20% down payment?",
            "a": "Not necessarily. While a 20% down payment eliminates PMI and reduces monthly payments, financial planners usually recommend keeping an emergency reserve (3 to 6 months of living expenses) plus cash for moving costs, closing costs, and immediate home repairs."
          },
          {
            "q": "How does down payment affect property taxes and insurance?",
            "a": "Your down payment does not change property taxes or homeowners insurance premiums. Those costs are assessed based on the property’s market/assessed value and insurance coverage, not the size of your mortgage loan."
          }
        ]}
      />
      <MortgageDownPaymentView locale="en" />
    </>
  );
}
