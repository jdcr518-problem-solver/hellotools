import React from 'react';
import { Metadata } from 'next';
import FreelancerTaxCalculationStepsView from '@/components/scenarios/FreelancerTaxCalculationStepsView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/freelancer-tax-calculator/scenarios/how-quarterly-estimated-payments-are-calculated';

export const metadata: Metadata = {
  title: 'How Quarterly Estimated Taxes Are Calculated',
  description:
    'See the exact step-by-step formula for quarterly estimated taxes: gross revenue, deductions, 15.3% SE tax, and four periodic payments.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Quarterly Estimated Payments Are Calculated: Step-by-Step',
    description:
      'Discover the exact formula sequence behind quarterly estimated tax vouchers: gross revenue, business write-offs, 15.3% SE tax, standard deductions, and 4 periodic payment vouchers.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Quarterly Estimated Payments Are Calculated',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Quarterly Estimated Taxes Are Calculated',
    description:
      'See the exact step-by-step formula for quarterly estimated taxes: gross revenue, deductions, 15.3% SE tax, and four periodic payments.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FreelancerTaxCalculationStepsPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"freelancer-tax-calculator"}
        toolName={"Freelancer Quarterly Tax Calculator"}
        scenarioPath={"/tools/freelancer-tax-calculator/scenarios/how-quarterly-estimated-payments-are-calculated"}
        pageName={"How Quarterly Estimated Payments Are Calculated: Step-by-Step — HelloTools"}
        faqs={[
          {
            "q": "Why does the calculator multiply net profit by 92.35% for SE tax?",
            "a": "IRS Schedule SE gives self-employed individuals an equivalent deduction to the employer portion of payroll taxes by assessing self-employment tax on only 92.35% of net earnings (100% minus 7.65%), rather than 100% of profits."
          },
          {
            "q": "Can I deduct business expenses even if I take the standard deduction?",
            "a": "Yes! Business write-offs are reported on Schedule C to determine your net profit (an “above-the-line” deduction). The standard deduction is then subtracted afterward from your adjusted gross income to determine your federal income tax base. You receive the full benefit of both."
          },
          {
            "q": "Are quarterly payments required to be equal?",
            "a": "Most freelancers use the regular installment method, paying 4 equal vouchers based on annual estimates. However, if your earnings are seasonal or concentrated in certain quarters, the IRS also permits the Annualized Income Installment Method to match payments closer to when revenue is earned."
          }
        ]}
      />
      <FreelancerTaxCalculationStepsView locale="en" />
    </>
  );
}
