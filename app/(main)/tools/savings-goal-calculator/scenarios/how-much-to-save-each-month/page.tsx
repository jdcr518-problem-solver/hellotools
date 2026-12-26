import React from 'react';
import { Metadata } from 'next';
import SavingsGoalMonthlyDepositView from '@/components/scenarios/SavingsGoalMonthlyDepositView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/savings-goal-calculator/scenarios/how-much-to-save-each-month';

export const metadata: Metadata = {
  title: 'How Much to Save Each Month for Your Goal',
  description:
    
    "Find the monthly deposit needed to grow $1,000 into $10,000 over 1 to 5 years at 5% APY compounded monthly with worked examples.",
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Should I Save Each Month to Reach My Goal?',
    description:
      'Worked savings goal example: turning $1,000 into $10,000 at 5% APY over 1–5 years. Understand the monthly contribution required to hit your deadline.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Required monthly savings calculation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much to Save Each Month for Your Goal',
    description:
      'Find the monthly deposit needed to grow $1,000 into $10,000 over 1 to 5 years at 5% APY compounded monthly with worked examples.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowMuchToSaveEachMonthPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"savings-goal-calculator"}
        toolName={"Savings Goal Calculator"}
        scenarioPath={"/tools/savings-goal-calculator/scenarios/how-much-to-save-each-month"}
        pageName={"How Much Should I Save Each Month to Reach My Goal?"}
        faqs={[
          {
            "q": "How does the calculator determine the required monthly contribution?",
            "a": "The calculator runs a high-precision binary search simulation over the exact monthly compounding equation to find the smallest monthly deposit that achieves or surpasses your target goal within your chosen deadline."
          },
          {
            "q": "Are contributions assumed at the beginning or end of each month?",
            "a": "In this simulation model, monthly deposits are added during each monthly compounding cycle, allowing current balance plus interest to accumulate consecutively."
          },
          {
            "q": "What if I cannot afford the required monthly deposit?",
            "a": "If the monthly deposit exceeds your budget, you have three options: extend your deadline, lower your target goal amount, or deposit an initial lump sum upfront to boost early compounding."
          },
          {
            "q": "Does this calculation factor in taxes or account fees?",
            "a": "No. The simulation calculates pure pre-tax interest growth. If your savings are held in a taxable account, taxes on earned interest will slightly reduce your net growth rate."
          }
        ]}
      />
      <SavingsGoalMonthlyDepositView locale="en" />
    </>
  );
}
