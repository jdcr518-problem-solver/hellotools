import React from 'react';
import { Metadata } from 'next';
import AmortizationInterestRateImpactView from '@/components/scenarios/AmortizationInterestRateImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/amortization-calculator/scenarios/how-interest-rate-affects-amortization';

export const metadata: Metadata = {
  title: 'How Interest Rate Affects Loan Amortization',
  description:
    'Compare how interest rates from 4.0% to 8.5% impact monthly installments, total interest paid, and early principal reduction on a $100,000 loan.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Interest Rate Affects Total Loan Cost and Payment Amortization',
    description:
      'Detailed interest rate sensitivity analysis showing why a small rate change creates an outsized surge in cumulative borrowing costs.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Interest Rate Affects Total Loan Cost',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Interest Rate Affects Loan Amortization',
    description:
      "Compare how interest rates from 4.0% to 8.5% impact monthly installments, total interest paid, and early principal reduction on a $100,000 loan.",
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowInterestRateAffectsAmortizationPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"amortization-calculator"}
        toolName={"Amortization Calculator"}
        scenarioPath={"/tools/amortization-calculator/scenarios/how-interest-rate-affects-amortization"}
        pageName={"How Interest Rate Affects Total Loan Cost and Payment Amortization"}
        faqs={[
          {
            "q": "Why does a 1% rate increase have such a large effect on total interest?",
            "a": "Because on a 30-year loan, that additional 1% is charged every single month on the remaining unpaid balance for up to 360 months. In the early years, the principal barely decreases, so interest accumulates extensively."
          },
          {
            "q": "How does interest rate affect the speed at which principal balance decreases?",
            "a": "A higher interest rate requires a higher dollar interest charge each month. Even with a larger total monthly installment, a smaller fraction goes to principal during the first 10 to 15 years, meaning your balance declines much more slowly."
          },
          {
            "q": "What is the difference between stated interest rate and APR?",
            "a": "The stated interest rate is the base percentage used to calculate monthly interest charges in the amortization schedule. APR (Annual Percentage Rate) incorporates both the interest rate and upfront lender fees or closing points."
          },
          {
            "q": "Does this calculation match the HelloTools Amortization Calculator?",
            "a": "Yes. All payments, monthly breakdowns, and total interest figures are generated directly using the calculateAmortization utility. You can test each interest rate in the calculator to verify the results."
          }
        ]}
      />
      <AmortizationInterestRateImpactView locale="en" />
    </>
  );
}
