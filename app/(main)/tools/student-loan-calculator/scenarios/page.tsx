import React from 'react';
import { Metadata } from 'next';
import StudentLoanScenariosHubView from '@/components/scenarios/StudentLoanScenariosHubView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/student-loan-calculator/scenarios';

export const metadata: Metadata = {
  title: 'Student Loan Calculator Scenarios and Examples',
  description:
    'Explore worked student loan scenarios: affordable debt by salary, 5- to 25-year repayment terms, and interest rate cost sensitivity.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Student Loan Calculator Scenarios and Examples',
    description:
      'Realistic student loan repayment scenarios demonstrating how loan balance, term length, and APR affect monthly payments and total interest cost.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Student Loan Calculator Scenarios and Examples',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Loan Calculator Scenarios and Examples',
    description:
      'Explore worked student loan scenarios: affordable debt by salary, 5- to 25-year repayment terms, and interest rate cost sensitivity.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function StudentLoanScenariosHubPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"student-loan-calculator"}
        toolName={"Student Loan Calculator"}
        scenarioPath={"/tools/student-loan-calculator/scenarios"}
      />
      <StudentLoanScenariosHubView locale="en" />
    </>
  );
}
