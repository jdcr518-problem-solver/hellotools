import React from 'react';
import { Metadata } from 'next';
import MortgageAffordabilityView from '@/components/scenarios/MortgageAffordabilityView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/mortgage-calculator/scenarios/how-much-house-can-i-afford';

export const metadata: Metadata = {
  title: 'How Much House Can I Afford? Scenarios',
  description:
    
    "Find out how much house you can afford from $250k to $500k with step-by-step math for principal, interest, property taxes, and insurance.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much House Can I Afford? – Mortgage Affordability Scenarios',
    description:
      'Worked home affordability calculations across multiple home price tiers using standard 30-year fixed mortgage rates, taxes, and insurance.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mortgage Affordability Calculation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much House Can I Afford? Scenarios',
    description:
      'Find out how much house you can afford from $250k to $500k with step-by-step math for principal, interest, property taxes, and insurance.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchHouseCanIAffordPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"mortgage-calculator"}
        toolName={"Mortgage Calculator"}
        scenarioPath={"/tools/mortgage-calculator/scenarios/how-much-house-can-i-afford"}
        pageName={"How Much House Can I Afford? – Mortgage Affordability Scenarios"}
        faqs={[
          {
            "q": "Does this affordability estimate include property tax and insurance?",
            "a": "Yes. The calculation factors in estimated property taxes (1.2% per year) and homeowners insurance ($1,200/year), giving you a more realistic estimate than principal and interest alone."
          },
          {
            "q": "What is the 28% housing affordability rule?",
            "a": "The 28% rule is a widely used personal-finance guideline stating that your total monthly housing costs (principal, interest, property tax, and insurance) should not exceed 28% of your gross monthly income."
          },
          {
            "q": "Does this estimate guarantee mortgage approval?",
            "a": "No. This is a mathematical planning estimate based on standard loan formulas. Actual lender approval depends on credit scores, debt-to-income (DTI) ratios, proof of income, lender overlays, and property appraisal."
          },
          {
            "q": "How does an interest rate change affect my affordability?",
            "a": "Even a 1% increase in interest rate noticeably increases monthly principal and interest. For instance, on a $240,000 loan, an increase from 4.5% to 5.5% raises the monthly P&I from $1,216.04 to $1,362.69 — an extra $146.65 each month."
          }
        ]}
      />
      <MortgageAffordabilityView locale="en" />
    </>
  );
}
