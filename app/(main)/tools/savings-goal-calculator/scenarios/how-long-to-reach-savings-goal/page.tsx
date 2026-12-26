import React from 'react';
import { Metadata } from 'next';
import SavingsGoalTimelineView from '@/components/scenarios/SavingsGoalTimelineView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/savings-goal-calculator/scenarios/how-long-to-reach-savings-goal';

export const metadata: Metadata = {
  title: 'How Long Will It Take to Reach My Savings Goal?',
  description:
    'Compare how monthly contributions of $100, $150, $200, $300, and $500 affect your timeline to reach a $10,000 savings goal with 5% APY compounded monthly.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Long Will It Take to Reach My Savings Goal?',
    description:
      'Worked savings timeline example: compare 5 monthly contribution rates to accumulate $10,000 starting with $1,000 at 5% APY.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Savings timeline comparison',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Long Will It Take to Reach My Savings Goal?',
    description:
      "Compare how monthly contributions of $100, $150, $200, $300, and $500 affect your timeline to reach a $10,000 savings goal with 5% APY compounded monthly.",
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowLongToReachSavingsGoalPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"savings-goal-calculator"}
        toolName={"Savings Goal Calculator"}
        scenarioPath={"/tools/savings-goal-calculator/scenarios/how-long-to-reach-savings-goal"}
        pageName={"How Long Will It Take to Reach My Savings Goal?"}
        faqs={[
          {
            "q": "What happens if I stop contributing after a few months?",
            "a": "If contributions stop, your accumulated balance continues to earn compound interest, but reaching your target goal will take substantially longer without fresh deposits."
          },
          {
            "q": "How does interest rate affect the required timeline?",
            "a": "Higher APYs accelerate balance growth, meaning you reach the target in fewer months. For shorter horizons (under 2 years), your monthly contribution is the dominant driver; for horizons beyond 5 years, interest rate becomes increasingly influential."
          },
          {
            "q": "Can I start with zero dollars in initial savings?",
            "a": "Yes. The Savings Goal Calculator supports a $0 starting balance. The timeline will simply take slightly longer because no initial capital is earning interest in month one."
          },
          {
            "q": "Is there a limit on how long the calculator can simulate?",
            "a": "The calculator simulates up to 600 months (50 years). If a very low deposit cannot reach the goal within 50 years, the calculator indicates that the timeframe exceeds 50 years."
          }
        ]}
      />
      <SavingsGoalTimelineView locale="en" />
    </>
  );
}
