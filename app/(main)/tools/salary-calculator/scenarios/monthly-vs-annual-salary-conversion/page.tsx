import React from 'react';
import { Metadata } from 'next';
import SalaryMonthlyVsAnnualView from '@/components/scenarios/SalaryMonthlyVsAnnualView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/salary-calculator/scenarios/monthly-vs-annual-salary-conversion';

export const metadata: Metadata = {
  title: 'Monthly vs. Annual Salary Conversion Guide',
  description:
    'Convert monthly salary to annual, bi-weekly, weekly, and hourly pay accurately. Avoid the 4-week month mistake with verified payroll conversion formulas.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Monthly vs Annual Salary Conversion: How to Convert Pay Accurately',
    description:
      'Convert monthly salary to annual, bi-weekly, weekly, and hourly pay accurately. Avoid the 4-week month mistake with verified payroll conversion formulas.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Monthly vs Annual Salary Conversion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Monthly vs. Annual Salary Conversion Guide',
    description:
      'Convert monthly salary to annual, bi-weekly, weekly, and hourly pay accurately. Avoid the 4-week month mistake with verified payroll conversion formulas.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function SalaryMonthlyVsAnnualPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"salary-calculator"}
        toolName={"Salary Calculator"}
        scenarioPath={"/tools/salary-calculator/scenarios/monthly-vs-annual-salary-conversion"}
        pageName={"Monthly vs Annual Salary Conversion: How to Convert Pay Accurately — HelloTools"}
        faqs={[
          {
            "q": "Why is weekly pay not simply my monthly salary divided by 4?",
            "a": "Only February in a non-leap year has exactly 28 days (4 weeks). Every other calendar month has 30 or 31 days (4.28 to 4.43 weeks). Dividing by 4 accounts for only 48 weeks, missing 4 full weeks of salary over the course of the year."
          },
          {
            "q": "What is a bi-weekly paycheck schedule and why do 2 months have 3 paychecks?",
            "a": "A bi-weekly payroll system distributes paychecks every two weeks, resulting in 26 pay periods per year (52 weeks ÷ 2). Because 26 paychecks divided across 12 months equals 2.167 paychecks per month, exactly two months every year contain three paychecks instead of two."
          },
          {
            "q": "How many total working hours are counted in a full-time year?",
            "a": "A standard full-time employee working 40 hours per week logs 2,080 hours per year (40 hours × 52 weeks). This benchmark is used widely across corporate compensation planning and federal wage guidelines."
          },
          {
            "q": "How do salaried contracts compare to hourly wage contracts?",
            "a": "Salaried contracts establish an agreed annual compensation figure regardless of whether a given workweek requires 38 or 44 hours (subject to exempt labor rules). Hourly employees are paid for exact recorded hours worked, often receiving 1.5x overtime for hours exceeding 40 per week."
          }
        ]}
      />
      <SalaryMonthlyVsAnnualView locale="en" />
    </>
  );
}
