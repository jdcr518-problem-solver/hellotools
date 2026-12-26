import React from 'react';
import { Metadata } from 'next';
import AmortizationTermComparisonView from '@/components/scenarios/AmortizationTermComparisonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/amortization-calculator/scenarios/how-loan-term-affects-principal-and-interest';

export const metadata: Metadata = {
  title: 'Loan Term: 15-Year vs. 30-Year Amortization',
  description:
    'Compare 10, 15, 20, and 30-year terms side-by-side. See how a 15-year term saves over $176,000 in interest on a $250,000 loan while building equity 4x faster.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Loan Term Affects Principal and Interest: 15-Year vs. 30-Year Comparison',
    description:
      'Detailed loan tenure comparison analyzing the fundamental trade-off between monthly payment affordability and lifetime interest cost.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: '15-Year vs 30-Year Amortization Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Loan Term: 15-Year vs. 30-Year Amortization',
    description:
      "Compare 10, 15, 20, and 30-year terms side-by-side. See how a 15-year term saves over $176,000 in interest on a $250,000 loan while building equity 4x faster.",
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowLoanTermAffectsPrincipalAndInterestPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"amortization-calculator"}
        toolName={"Amortization Calculator"}
        scenarioPath={"/tools/amortization-calculator/scenarios/how-loan-term-affects-principal-and-interest"}
        pageName={"How Loan Term Affects Principal and Interest: 15-Year vs. 30-Year Comparison"}
        faqs={[
          {
            "q": "Why is total interest so much higher on a 30-year loan than a 15-year loan?",
            "a": "A 30-year term stretches repayment across 360 months instead of 180 months. Because the loan balance remains substantially larger for the first 15 years, interest is calculated on a much higher principal month after month, resulting in more than double the total interest paid."
          },
          {
            "q": "Is the monthly payment on a 15-year loan double that of a 30-year loan?",
            "a": "No. While the term is cut in half (from 30 years to 15 years), the monthly payment only increases by about 38% ($2,177.77 vs $1,580.17 in our $250k example). This is because you avoid vast amounts of compounding interest, so less total money is required to retire the debt."
          },
          {
            "q": "Does loan term affect the interest rate offered by lenders?",
            "a": "In many consumer lending markets (especially residential mortgages), 15-year loans often carry slightly lower interest rates (typically 0.25% to 0.75% lower) than 30-year loans because lenders face less duration risk. In our example, we used an identical 6.50% rate to illustrate the pure mathematical impact of term length alone."
          },
          {
            "q": "Does this calculation match the HelloTools Amortization Calculator?",
            "a": "Yes. All monthly payments, interest totals, and five-year balances are computed directly with the calculateAmortization utility. You can enter $250,000 and 6.5% with 10, 15, 20, or 30 years into the calculator to verify each schedule."
          }
        ]}
      />
      <AmortizationTermComparisonView locale="en" />
    </>
  );
}
