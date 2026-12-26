import React from 'react';
import { Metadata } from 'next';
import StudentLoanRateComparisonView from '@/components/scenarios/StudentLoanRateComparisonView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/student-loan-calculator/scenarios/how-interest-rate-changes-student-loan-cost';

export const metadata: Metadata = {
  title: 'How Interest Rates Affect Student Loan Cost',
  description:
    'Compare 4.5%, 6.5%, 8.0%, and 10.0% APR on a $40,000 student loan over 10 years. See how interest rates change monthly installments and total borrowing costs.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Interest Rate Changes Your Student Loan Cost',
    description:
      'Numerical analysis demonstrating how a 2% rate difference adds thousands of dollars in cumulative student loan interest charges.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Student Loan Interest Rate Comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Interest Rates Affect Student Loan Cost',
    description:
      'Compare 4.5%, 6.5%, 8.0%, and 10.0% APR on a $40,000 student loan over 10 years. See how interest rates change monthly installments and total borrowing costs.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowInterestRateChangesStudentLoanCostPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"student-loan-calculator"}
        toolName={"Student Loan Calculator"}
        scenarioPath={"/tools/student-loan-calculator/scenarios/how-interest-rate-changes-student-loan-cost"}
        pageName={"How Interest Rate Changes Your Student Loan Cost"}
        faqs={[
          {
            "q": "How are federal student loan interest rates determined?",
            "a": "Federal student loan interest rates are set each year by the U.S. Congress based on the high yield of the 10-year Treasury note plus a statutory markup. Once disbursed, federal direct loans have a fixed interest rate that never changes for the life of that loan."
          },
          {
            "q": "What is the difference between subsidized and unsubsidized student loans?",
            "a": "For federal Direct Subsidized loans, the government pays the interest while you are enrolled in school at least half-time and during grace periods. For Unsubsidized loans, interest accrues immediately from the date of disbursement and is capitalized if unpaid."
          },
          {
            "q": "Can refinancing lower my student loan interest rate?",
            "a": "Yes, if you have good credit (typically 670+) and sufficient income, private lenders may offer lower rates than your current loans. However, refinancing federal loans with a private lender permanently forfeits federal protections like income-driven repayment and forgiveness programs."
          },
          {
            "q": "Does making extra principal payments reduce my effective interest rate?",
            "a": "While it does not change your contract APR, extra payments directly pay down your principal balance early. Since interest is calculated on remaining balance, paying down principal reduces total interest accrued, achieving the same financial benefit as a lower interest rate."
          }
        ]}
      />
      <StudentLoanRateComparisonView locale="en" />
    </>
  );
}
