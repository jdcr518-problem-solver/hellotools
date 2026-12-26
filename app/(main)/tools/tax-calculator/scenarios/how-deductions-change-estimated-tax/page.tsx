import React from 'react';
import { Metadata } from 'next';
import TaxDeductionsImpactView from '@/components/scenarios/TaxDeductionsImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/tax-calculator/scenarios/how-deductions-change-estimated-tax';

export const metadata: Metadata = {
  title: 'How Deductions Change Your Estimated Tax',
  description:
    'Discover how claiming standard or itemized deductions lowers taxable income and shelters earnings at your marginal tax bracket to generate real tax savings.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Deductions Change Your Estimated Tax: Savings & Shelter Analysis',
    description:
      'Discover how claiming standard or itemized deductions lowers taxable income and shelters earnings at your marginal tax bracket to generate real tax savings.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Deductions Change Estimated Tax',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Deductions Change Your Estimated Tax',
    description:
      'Discover how claiming standard or itemized deductions lowers taxable income and shelters earnings at your marginal tax bracket to generate real tax savings.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function TaxDeductionsImpactPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"tax-calculator"}
        toolName={"Tax Calculator"}
        scenarioPath={"/tools/tax-calculator/scenarios/how-deductions-change-estimated-tax"}
        pageName={"How Deductions Change Your Estimated Tax: Savings & Shelter Analysis — HelloTools"}
        faqs={[
          {
            "q": "How do deductions reduce my estimated federal tax?",
            "a": "Deductions are subtracted from your gross annual income to arrive at your taxable income base. Because progressive tax rates are applied to the smaller taxable remainder, every dollar of deduction shelters income from your top marginal tax bracket."
          },
          {
            "q": "What is the 2024 standard deduction for single filers?",
            "a": "For the 2024 tax year, the IRS standard deduction for single filers is $14,600. This is the default deduction prefilled in the HelloTools Tax Calculator."
          },
          {
            "q": "What is the difference between a tax deduction and a tax credit?",
            "a": "A tax deduction reduces your taxable income, saving you money based on your marginal tax rate (e.g. a $1,000 deduction in the 22% bracket saves $220). A tax credit is a dollar-for-dollar reduction of the final tax bill (e.g. a $1,000 credit saves exactly $1,000 regardless of your bracket)."
          },
          {
            "q": "Can I enter custom deductions into the HelloTools Tax Calculator?",
            "a": "Yes. The \"Deductions\" field accepts any valid numeric dollar amount. You can enter your expected itemized deduction total, standard deduction, or combined pre-tax retirement and health savings to see how they impact your estimated tax liability."
          }
        ]}
      />
      <TaxDeductionsImpactView locale="en" />
    </>
  );
}
