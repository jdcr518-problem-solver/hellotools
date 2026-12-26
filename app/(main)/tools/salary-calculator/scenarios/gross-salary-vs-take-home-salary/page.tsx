import React from 'react';
import { Metadata } from 'next';
import SalaryGrossVsNetView from '@/components/scenarios/SalaryGrossVsNetView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/salary-calculator/scenarios/gross-salary-vs-take-home-salary';

export const metadata: Metadata = {
  title: 'Gross Salary vs. Take-Home Pay Explained',
  description:
    'Understand the difference between gross salary and take-home pay, including how taxes, FICA, and payroll deductions shape net income.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Gross Salary vs Take-Home Salary: What You Actually Keep',
    description:
      'Learn the difference between gross contractual salary and take-home pay. See how mandatory taxes, FICA withholdings, and payroll deductions impact spendable income.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gross Salary vs Take-Home Salary',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gross Salary vs. Take-Home Pay Explained',
    description:
      'Understand the difference between gross salary and take-home pay, including how taxes, FICA, and payroll deductions shape net income.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function SalaryGrossVsNetPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"salary-calculator"}
        toolName={"Salary Calculator"}
        scenarioPath={"/tools/salary-calculator/scenarios/gross-salary-vs-take-home-salary"}
        pageName={"Gross Salary vs Take-Home Salary: What You Actually Keep — HelloTools"}
        faqs={[
          {
            "q": "Why is my paycheck direct deposit so much lower than my gross salary rate?",
            "a": "Employers are required by law to withhold federal, state, and payroll taxes (such as Social Security and Medicare) before issuing payment. Additionally, any voluntary pre-tax deductions you enrolled in—such as employee health insurance premiums, dental plans, HSA/FSA contributions, and 401(k) retirement contributions—are subtracted from your gross compensation."
          },
          {
            "q": "What is the difference between pre-tax and post-tax deductions?",
            "a": "Pre-tax deductions (such as traditional 401(k) contributions and health insurance premiums) are subtracted from your gross income before income taxes are computed, lowering your overall taxable earnings. Post-tax deductions (such as Roth 401(k) contributions or wage garnishments) are deducted after all statutory taxes have been withheld."
          },
          {
            "q": "Why does the HelloTools Salary Calculator calculate gross pay rather than net pay?",
            "a": "Gross pay is an objective mathematical conversion that applies universally regardless of location or household status. Net take-home pay depends heavily on individual filing status, state and municipal tax jurisdictions, deductions, and exemptions. For net tax modeling, explore our dedicated Tax Calculator."
          },
          {
            "q": "How do overtime hours affect my gross versus take-home salary?",
            "a": "Under standard non-exempt labor laws, hours worked beyond 40 per week are typically compensated at 1.5 times your standard hourly rate (time-and-a-half). While this increases your total gross earnings, the additional income may be withheld at a higher marginal bracket for that specific pay cycle."
          }
        ]}
      />
      <SalaryGrossVsNetView locale="en" />
    </>
  );
}
