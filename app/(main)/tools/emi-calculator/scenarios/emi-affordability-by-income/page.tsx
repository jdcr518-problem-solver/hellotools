import React from 'react';
import { Metadata } from 'next';
import EmiAffordabilityView from '@/components/scenarios/EmiAffordabilityView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';
import { getScenarioHreflangMap } from '@/lib/i18n';

const PATH = '/tools/emi-calculator/scenarios/emi-affordability-by-income';
const hreflangLanguages = getScenarioHreflangMap(PATH);

export const metadata: Metadata = {
  title: 'How Much EMI Can I Afford on My Monthly Income?',
  description:
    'Learn how lenders use an income-to-EMI ratio to determine loan affordability. Worked examples for $3,000–$7,000 monthly incomes at 8% per annum.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
    languages: hreflangLanguages,
  },
  openGraph: {
    title: 'How Much EMI Can I Afford on My Monthly Income?',
    description:
      'Worked examples showing how a 40–50% income-to-EMI guideline translates into a comfortable monthly payment ceiling for different salary levels.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EMI affordability by income',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much EMI Can I Afford on My Monthly Income?',
    description:
      'Learn how lenders use an income-to-EMI ratio to determine loan affordability. Worked examples for $3,000–$7,000 monthly incomes at 8% per annum.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function EmiAffordabilityPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"emi-calculator"}
        toolName={"EMI / Loan Calculator"}
        scenarioPath={"/tools/emi-calculator/scenarios/emi-affordability-by-income"}
        pageName={"How Much EMI Can I Afford on My Monthly Income?"}
        faqs={[
          {
            "q": "Is the 40% rule a hard limit?",
            "a": "No. The 40–50% guideline is a commonly used planning rule, not a universal legal cap. Different lenders have different policies. Always check directly with your lender."
          },
          {
            "q": "Does the ratio apply to gross income or take-home (net) income?",
            "a": "Lenders often assess eligibility using gross income, but it is safer to plan affordability using your take-home (net) pay so you are not over-committing."
          },
          {
            "q": "Does this include existing loan payments?",
            "a": "Yes, lenders assess total debt obligations — all existing EMIs plus the new proposed EMI relative to income."
          },
          {
            "q": "Why do the loan amounts change if I use a different interest rate?",
            "a": "A higher interest rate increases the monthly payment for a given principal, so the same maximum EMI supports a smaller loan."
          }
        ]}
      />
      <EmiAffordabilityView locale="en" />
    </>
  );
}
