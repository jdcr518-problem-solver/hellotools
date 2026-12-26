import React from 'react';
import { Metadata } from 'next';
import TaxGrossVsTaxableIncomeView from '@/components/scenarios/TaxGrossVsTaxableIncomeView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/tax-calculator/scenarios/gross-income-vs-taxable-income';

export const metadata: Metadata = {
  title: 'Gross Income vs. Taxable Income Explained',
  description:
    'Learn the difference between gross income and taxable income. See how standard deductions shelter earnings and how the taxable base is determined.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'Gross Income vs Taxable Income: Understanding What Gets Taxed',
    description:
      'Learn the difference between gross income and taxable income. See how standard deductions shelter earnings and how the taxable base is determined.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Gross Income vs Taxable Income',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gross Income vs. Taxable Income Explained',
    description:
      'Learn the difference between gross income and taxable income. See how standard deductions shelter earnings and how the taxable base is determined.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function TaxGrossVsTaxableIncomePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"tax-calculator"}
        toolName={"Tax Calculator"}
        scenarioPath={"/tools/tax-calculator/scenarios/gross-income-vs-taxable-income"}
        pageName={"Gross Income vs Taxable Income: Understanding What Gets Taxed — HelloTools"}
        faqs={[
          {
            "q": "What is the primary difference between gross income and taxable income?",
            "a": "Gross income is your total earnings before any adjustments or deductions. Taxable income is the smaller amount that remains after subtracting allowable deductions (such as the standard deduction). Progressive tax rates are applied exclusively to taxable income."
          },
          {
            "q": "Can deductions reduce my taxable income below zero?",
            "a": "No. In the HelloTools Tax Calculator model, taxable income cannot drop below zero (calculated as Math.max(0, income - deductions)). If your deductions equal or exceed your gross income, your taxable income is $0 and your federal tax liability is $0."
          },
          {
            "q": "Why does effective tax rate differ when calculated against gross vs taxable income?",
            "a": "Your effective rate against gross income (Total Tax / Gross Income) indicates what fraction of your total earnings went to taxes. Your effective rate against taxable income (Total Tax / Taxable Income) measures the average tax on the taxable portion only, and is naturally higher because it excludes the deduction shelter."
          },
          {
            "q": "Does this calculator include pre-tax payroll deductions like 401(k) or health insurance?",
            "a": "You can input voluntary pre-tax deductions into the \"Deductions\" field along with your standard deduction to model how contributing to a traditional 401(k), HSA, or health premium reduces your taxable income base."
          }
        ]}
      />
      <TaxGrossVsTaxableIncomeView locale="en" />
    </>
  );
}
