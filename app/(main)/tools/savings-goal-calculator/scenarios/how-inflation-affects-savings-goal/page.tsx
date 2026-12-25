import React from 'react';
import { Metadata } from 'next';
import SavingsGoalInflationView from '@/components/scenarios/SavingsGoalInflationView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/savings-goal-calculator/scenarios/how-inflation-affects-savings-goal';

export const metadata: Metadata = {
  title: 'How Inflation Affects Your Savings Goal',
  description:
    'Learn how a 3% annual inflation rate reduces purchasing power over 1 to 10 years and calculate the adjusted monthly savings required to meet your real financial target.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Inflation Affects Your Savings Goal',
    description:
      'Compare nominal savings goals against inflation-adjusted targets over 1 to 10 years. Understand purchasing power preservation with worked examples.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Inflation impact on savings goal',
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function HowInflationAffectsSavingsGoalPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"savings-goal-calculator"}
        toolName={"Savings Goal Calculator"}
        scenarioPath={"/tools/savings-goal-calculator/scenarios/how-inflation-affects-savings-goal"}
        pageName={"How Inflation Affects Your Savings Goal"}
        faqs={[
          {
            "q": "Does the live Savings Goal Calculator adjust for inflation automatically?",
            "a": "The main Savings Goal Calculator computes nominal future balances based on your chosen APY. To plan for inflation, you can either enter an inflation-adjusted target goal amount or enter a \"real return\" rate (your APY minus expected inflation)."
          },
          {
            "q": "What is a reasonable long-term inflation assumption?",
            "a": "Most central banks target an annual inflation rate of approximately 2% to 3%. Historical long-term averages in developed economies often range between 2.5% and 3.5%."
          },
          {
            "q": "Where can I calculate historical or projected inflation figures?",
            "a": "You can use the HelloTools Inflation Calculator, which provides official BLS Consumer Price Index (CPI-U) data as well as custom future inflation projections."
          },
          {
            "q": "Are high-yield savings accounts enough to beat inflation?",
            "a": "When central bank interest rates are high, high-yield savings accounts often offer rates that match or slightly exceed inflation. However, taxes on interest income can reduce your net return, making long-term goals beyond 5–10 years better suited for diversified investment accounts."
          }
        ]}
      />
      <SavingsGoalInflationView locale="en" />
    </>
  );
}
