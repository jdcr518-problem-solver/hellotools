import React from 'react';
import { Metadata } from 'next';
import NetWorthDebtImpactView from '@/components/scenarios/NetWorthDebtImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/net-worth-calculator/scenarios/how-debt-affects-net-worth';

export const metadata: Metadata = {
  title: 'How Debt Affects Your Net Worth',
  description:
    'Discover how mortgages, student loans, car notes, and credit cards reduce personal net worth and change your debt-to-asset leverage ratio.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Debt Affects Your Net Worth — Liabilities Analysis',
    description:
      'Discover how mortgages, student loans, car notes, and credit cards reduce personal net worth and change your debt-to-asset leverage ratio.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Debt Affects Your Net Worth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Debt Affects Your Net Worth',
    description:
      'Discover how mortgages, student loans, car notes, and credit cards reduce personal net worth and change your debt-to-asset leverage ratio.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowDebtAffectsNetWorthPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"net-worth-calculator"}
        toolName={"Net Worth Calculator"}
        scenarioPath={"/tools/net-worth-calculator/scenarios/how-debt-affects-net-worth"}
        pageName={"How Debt Affects Your Net Worth — Liabilities Analysis — HelloTools"}
        faqs={[
          {
            "q": "Does paying off debt using cash change your net worth immediately?",
            "a": "Mathematically, paying down debt with existing cash does not change net worth on that day: cash assets decrease by the same amount liabilities decrease ($1,000 less cash − $1,000 less debt = $0 change in net worth). However, it improves your debt-to-asset ratio and eliminates future ongoing interest expenses."
          },
          {
            "q": "How does taking out a mortgage affect initial net worth?",
            "a": "When purchasing a home, your liquid cash down payment converts into home equity. The new mortgage liability is balanced by the home's fair market value added to the asset side, meaning net worth typically experiences only a minor change related to transaction fees and closing costs."
          },
          {
            "q": "What is the best way to reverse a negative net worth?",
            "a": "Reversing a negative net worth requires either increasing total assets (saving money from income, building retirement balances) or paying down existing liabilities, especially high-interest credit card debt that compounds aggressively."
          }
        ]}
      />
      <NetWorthDebtImpactView locale="en" />
    </>
  );
}
