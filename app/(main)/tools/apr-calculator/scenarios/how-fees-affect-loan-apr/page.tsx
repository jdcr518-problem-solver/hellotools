import React from 'react';
import { Metadata } from 'next';
import AprFeesImpactView from '@/components/scenarios/AprFeesImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/apr-calculator/scenarios/how-fees-affect-loan-apr';

export const metadata: Metadata = {
  title: 'How Fees Affect the APR of a Loan',
  description:
    'Discover how upfront financing charges, origination points, and loan duration determine your effective APR and total out-of-pocket borrowing costs.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Fees Affect the APR of a Loan',
    description:
      'Discover how upfront financing charges, origination points, and loan duration determine your effective APR and total out-of-pocket borrowing costs.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Fees Affect the APR of a Loan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Fees Affect the APR of a Loan',
    description:
      'Discover how upfront financing charges, origination points, and loan duration determine your effective APR and total out-of-pocket borrowing costs.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowFeesAffectLoanAprPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"apr-calculator"}
        toolName={"APR Calculator"}
        scenarioPath={"/tools/apr-calculator/scenarios/how-fees-affect-loan-apr"}
        pageName={"How Fees Affect the APR of a Loan — HelloTools"}
        faqs={[
          {
            "q": "What happens if the lender rolls upfront fees into the loan balance?",
            "a": "If fees are financed (added to the principal balance rather than paid from out-of-pocket cash), your borrowed balance increases. You will pay interest on those fees for the life of the loan, which increases monthly payments and cumulative interest."
          },
          {
            "q": "Are discount points considered upfront loan fees in APR?",
            "a": "Yes. Discount points paid at closing to lower your stated interest rate are upfront financing charges and are included in the APR calculation."
          },
          {
            "q": "Why are short-term loans so sensitive to upfront fees?",
            "a": "Upfront fees represent a fixed one-time dollar expense. In a short-term loan (e.g. 12 or 24 months), there are fewer monthly payment periods over which to distribute that cost, resulting in a significantly higher annualized rate."
          },
          {
            "q": "Are all closing costs included in APR calculations?",
            "a": "No. Generally, only charges directly tied to extending credit (origination fees, processing fees, points, underwriting charges) are included. Third-party closing costs such as notary, recording, or title transfer fees are frequently excluded depending on local regulations."
          }
        ]}
      />
      <AprFeesImpactView locale="en" />
    </>
  );
}
