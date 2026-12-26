import React from 'react';
import { Metadata } from 'next';
import StudentLoanAffordabilityView from '@/components/scenarios/StudentLoanAffordabilityView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/student-loan-calculator/scenarios/how-much-student-loan-can-i-afford';

export const metadata: Metadata = {
  title: 'How Much Student Loan Can I Afford?',
  description:
    'Find out how much student debt is affordable based on your expected monthly income, starting salary guidelines, and standard 10-year repayment terms.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Student Loan Can I Afford? – Education Debt Scenarios',
    description:
      'Worked student loan affordability calculations across income levels using the standard 10% debt budget guideline and 10-year amortization.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Student Loan Affordability Calculation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Student Loan Can I Afford?',
    description:
      'Find out how much student debt is affordable based on your expected monthly income, starting salary guidelines, and standard 10-year repayment terms.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchStudentLoanCanIAffordPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"student-loan-calculator"}
        toolName={"Student Loan Calculator"}
        scenarioPath={"/tools/student-loan-calculator/scenarios/how-much-student-loan-can-i-afford"}
        pageName={"How Much Student Loan Can I Afford? – Education Debt Scenarios"}
        faqs={[
          {
            "q": "What is the 8% to 10% rule for student loan debt?",
            "a": "The 8% to 10% rule advises that your total monthly student loan obligations should not exceed 8% to 10% of your gross monthly income. This ensures you maintain adequate cash flow for rent, food, transportation, emergency savings, and retirement contributions."
          },
          {
            "q": "Does this affordability estimate guarantee that a lender will approve my loan?",
            "a": "No. This estimate is a budgeting guideline based solely on mathematical loan formulas. Actual loan approval and interest rates depend on credit scores, co-signers, employment history, school eligibility, and individual lender criteria."
          },
          {
            "q": "What if my starting salary is lower than anticipated?",
            "a": "If your actual income is lower than expected, monthly fixed payments will absorb a larger portion of your take-home pay. For federal student loans, borrowers may explore income-driven repayment plans through the federal government; private loans typically require refinancing or hardship forbearance agreements."
          },
          {
            "q": "Does this calculation include loan origination fees?",
            "a": "No. Federal student loans charge an upfront origination fee (typically 1.057% for direct subsidized/unsubsidized loans and 4.228% for PLUS loans) deducted from the disbursement. To account for fees, you would need to borrow slightly more to net your required tuition amount."
          }
        ]}
      />
      <StudentLoanAffordabilityView locale="en" />
    </>
  );
}
