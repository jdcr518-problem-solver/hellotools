import React from 'react';
import { Metadata } from 'next';
import AmortizationPaymentsOverTimeView from '@/components/scenarios/AmortizationPaymentsOverTimeView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/amortization-calculator/scenarios/how-loan-payments-change-over-time';

export const metadata: Metadata = {
  title: 'How Loan Payments Change Over Time',
  description:
    'Learn how loan payments shift from interest-heavy to principal-heavy over time. View worked 30-year amortization milestones and identify the crossover point.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Loan Payments Change Over Time: Principal vs. Interest Breakdown',
    description:
      'Worked step-by-step example of how monthly payments transition from 83% interest in Month 1 to 99% principal in Month 360.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Loan Payments Change Over Time',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Loan Payments Change Over Time',
    description:
      'Learn how loan payments shift from interest-heavy to principal-heavy over time. View worked 30-year amortization milestones and identify the crossover point.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowLoanPaymentsChangeOverTimePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"amortization-calculator"}
        toolName={"Amortization Calculator"}
        scenarioPath={"/tools/amortization-calculator/scenarios/how-loan-payments-change-over-time"}
        pageName={"How Loan Payments Change Over Time: Principal vs. Interest Breakdown"}
        faqs={[
          {
            "q": "Why is most of my early loan payment allocated to interest?",
            "a": "Interest is charged directly on the outstanding principal balance. In Month 1, your balance is at its maximum ($200,000), resulting in the largest possible monthly interest charge ($1,000 at 6%). Because the total payment is fixed at $1,199.10, only the leftover amount ($199.10) is applied to principal."
          },
          {
            "q": "At what point does more of the payment go toward principal than interest?",
            "a": "The crossover point depends on the interest rate and term. At 6% on a 30-year loan, crossover occurs in Month 223 (Year 19). At higher interest rates, crossover occurs even later; at lower interest rates, crossover occurs earlier in the loan life."
          },
          {
            "q": "Does the monthly payment amount ever change on a fixed amortization loan?",
            "a": "No. On a standard fixed installment loan, the base principal-and-interest installment remains exactly the same every month until maturity. If your monthly mortgage bill changes in the real world, it is almost always due to fluctuations in escrow items such as local property taxes or homeowner’s insurance."
          },
          {
            "q": "Does this calculation match the HelloTools Amortization Calculator?",
            "a": "Yes. This scenario is computed using the exact same calculateAmortization utility that powers the main calculator. You can reproduce this exact table by entering $200,000 loan amount, 6% interest rate, and 30 years into the tool."
          }
        ]}
      />
      <AmortizationPaymentsOverTimeView locale="en" />
    </>
  );
}
