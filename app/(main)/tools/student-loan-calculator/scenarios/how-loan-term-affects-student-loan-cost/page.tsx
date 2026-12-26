import React from 'react';
import { Metadata } from 'next';
import StudentLoanTermComparisonView from '@/components/scenarios/StudentLoanTermComparisonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/student-loan-calculator/scenarios/how-loan-term-affects-student-loan-cost';

export const metadata: Metadata = {
  title: 'How Loan Term Affects Student Loan Cost',
  description:
    'Compare 5, 10, 15, 20, and 25-year student loan terms on a $35,000 balance. See the trade-off between lower monthly payments and total interest charges.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Loan Term Affects Monthly Payments and Total Interest',
    description:
      'Detailed term comparison demonstrating how extending student loan repayment from 10 to 25 years increases total interest by over 180%.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Student Loan Term Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Loan Term Affects Student Loan Cost',
    description:
      'Compare 5, 10, 15, 20, and 25-year student loan terms on a $35,000 balance. See the trade-off between lower monthly payments and total interest charges.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowLoanTermAffectsStudentLoanCostPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"student-loan-calculator"}
        toolName={"Student Loan Calculator"}
        scenarioPath={"/tools/student-loan-calculator/scenarios/how-loan-term-affects-student-loan-cost"}
        pageName={"How Loan Term Affects Monthly Payments and Total Interest"}
        faqs={[
          {
            "q": "What is the standard repayment term for federal student loans?",
            "a": "Under the standard federal repayment plan, loans are automatically amortized over 10 years (120 monthly installments). Direct Consolidation loans with balances over $7,500 may qualify for extended terms from 12 to 30 years."
          },
          {
            "q": "Can I pay off my student loan early without penalty?",
            "a": "Yes. Under federal law and standard private lending rules in the United States, student loans cannot carry prepayment penalties. You can make extra payments or pay off the entire balance early at any time to save interest."
          },
          {
            "q": "Does extending my loan term hurt my credit score?",
            "a": "No. Extending your repayment term or refinancing to a longer schedule does not inherently damage your credit score. As long as you make all scheduled payments on time, your credit history will reflect positive repayment performance."
          },
          {
            "q": "Is it better to invest extra cash or pay off student loans faster?",
            "a": "It depends on your interest rate and risk tolerance. If your loan interest rate is high (e.g., 7% to 9%+), paying it off offers a guaranteed, risk-free return equal to your APR. For low fixed-rate loans (e.g., 3% to 4%), long-term diversified index investing or contributing to an employer-matched 401(k) may offer higher projected returns."
          }
        ]}
      />
      <StudentLoanTermComparisonView locale="en" />
    </>
  );
}
