import React from 'react';
import { Metadata } from 'next';
import FreelancerTaxIncomeImpactView from '@/components/scenarios/FreelancerTaxIncomeImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/freelancer-tax-calculator/scenarios/how-income-changes-affect-quarterly-estimates';

export const metadata: Metadata = {
  title: 'How Income Affects Quarterly Tax Estimates',
  description:
    
    "Compare $35k, $80k, and $150k freelance income scenarios to see why quarterly estimated tax payments rise faster under progressive brackets.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Income Changes Affect Your Quarterly Estimate',
    description:
      'Compare low ($35k), moderate ($80k), and high ($150k) freelance income scenarios to see why quarterly estimated tax vouchers rise faster than gross earnings due to progressive brackets.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Income Changes Affect Quarterly Estimates',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Income Affects Quarterly Tax Estimates',
    description:
      'Compare $35k, $80k, and $150k freelance income scenarios to see why quarterly estimated tax payments rise faster under progressive brackets.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FreelancerTaxIncomeImpactPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"freelancer-tax-calculator"}
        toolName={"Freelancer Quarterly Tax Calculator"}
        scenarioPath={"/tools/freelancer-tax-calculator/scenarios/how-income-changes-affect-quarterly-estimates"}
        pageName={"How Income Changes Affect Your Quarterly Estimate — HelloTools"}
        faqs={[
          {
            "q": "Why does the effective tax rate increase from 16.7% to 24.6%?",
            "a": "Self-employment tax is mostly flat (15.3%), but federal income tax is progressive. At $35k gross income, the $14,600 standard deduction shields over 47% of net profit from federal income tax. At $150k gross income, the standard deduction shields only 11% of net profit, pushing the majority of earnings into the 22% and 24% marginal tax brackets."
          },
          {
            "q": "What happens to Social Security tax if my net earnings exceed the wage cap?",
            "a": "The calculator incorporates the IRS Social Security annual wage cap ($168,600 for 2024, $176,100 for 2025, and $181,800 for 2026). Once your Schedule SE taxable earnings pass that threshold, you no longer pay the 12.4% Social Security tax on subsequent earnings, though the 2.9% Medicare tax continues uncapped."
          },
          {
            "q": "How should I adjust my quarterly payments if my income suddenly jumps mid-year?",
            "a": "If you land a major new contract or raise your billing rates mid-year, recalculate your estimated annual totals immediately using the calculator. Increasing your remaining quarterly payments prevents a large surprise tax bill and potential underpayment penalties when filing your annual return."
          }
        ]}
      />
      <FreelancerTaxIncomeImpactView locale="en" />
    </>
  );
}
