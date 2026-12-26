import React from 'react';
import { Metadata } from 'next';
import AutoLoanAffordabilityView from '@/components/scenarios/AutoLoanAffordabilityView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/auto-loan-calculator/scenarios/how-much-car-can-i-afford';

export const metadata: Metadata = {
  title: 'How Much Car Can I Afford? Loan Scenarios',
  description:
    
    "Find out how much car you can afford from $25,000 to $55,000 with worked step-by-step math for monthly payments, sales tax, and interest.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Car Can I Afford? – Auto Loan Affordability Scenarios',
    description:
      'Worked auto affordability calculations across multiple vehicle price tiers using standard 60-month loan terms, sales tax, and doc fees.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Auto Loan Affordability Calculation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Car Can I Afford? Loan Scenarios',
    description:
      'Find out how much car you can afford from $25,000 to $55,000 with worked step-by-step math for monthly payments, sales tax, and interest.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchCarCanIAffordPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"auto-loan-calculator"}
        toolName={"Auto Loan Calculator"}
        scenarioPath={"/tools/auto-loan-calculator/scenarios/how-much-car-can-i-afford"}
        pageName={"How Much Car Can I Afford? – Auto Loan Affordability Scenarios"}
        faqs={[
          {
            "q": "Does this affordability estimate include sales tax and dealer fees?",
            "a": "Yes. The calculation applies state sales tax (6.0%) to the net vehicle purchase price after subtracting the trade-in allowance, plus $500 in estimated registration and documentation fees rolled into the financing principal."
          },
          {
            "q": "What is the 10% to 15% rule for car affordability?",
            "a": "The rule recommends keeping your monthly auto loan payment to no more than 10% to 15% of your net monthly take-home pay, ensuring you maintain sufficient margin for insurance, fuel, savings, and other living expenses."
          },
          {
            "q": "Does this calculator estimate guarantee loan approval or interest rates?",
            "a": "No. This is a mathematical planning tool. Actual loan terms, interest rates, and loan approval depend on your credit score, employment stability, debt-to-income (DTI) ratio, and individual lender criteria."
          },
          {
            "q": "How does my credit score affect auto loan affordability?",
            "a": "Borrowers with excellent credit (740+) generally receive the lowest promotional APRs, while lower credit scores may attract rates of 10% to 15% or higher, which can increase monthly payments and add thousands of dollars in total interest."
          }
        ]}
      />
      <AutoLoanAffordabilityView locale="en" />
    </>
  );
}
