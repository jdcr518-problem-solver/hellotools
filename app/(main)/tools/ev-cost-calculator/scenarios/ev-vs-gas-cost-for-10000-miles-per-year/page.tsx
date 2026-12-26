import React from 'react';
import { Metadata } from 'next';
import EvCost10kMilesView from '@/components/scenarios/EvCost10kMilesView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/ev-cost-calculator/scenarios/ev-vs-gas-cost-for-10000-miles-per-year';

export const metadata: Metadata = {
  title: 'EV vs. Gas Cost for 10,000 Miles Per Year',
  description:
    'Compare annual EV charging vs. gasoline costs for 10,000 miles per year with worked calculations and multi-mileage savings comparisons.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'EV vs Gas Cost for 10,000 Miles Per Year – Charging Savings Analysis',
    description:
      'Worked step-by-step numerical comparison showing electricity charging costs versus gasoline pump expenses for 10,000 miles annually.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EV vs Gas Cost for 10,000 Miles Per Year',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EV vs. Gas Cost for 10,000 Miles Per Year',
    description:
      'Compare annual EV charging vs. gasoline costs for 10,000 miles per year with worked calculations and multi-mileage savings comparisons.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function EvCost10kMilesPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"ev-cost-calculator"}
        toolName={"EV Charging vs Gas Cost Calculator"}
        scenarioPath={"/tools/ev-cost-calculator/scenarios/ev-vs-gas-cost-for-10000-miles-per-year"}
        pageName={"EV vs Gas Cost for 10,000 Miles Per Year – Charging Savings Analysis"}
        faqs={[
          {
            "q": "How much does it cost to charge an EV for 10,000 miles?",
            "a": "At an average efficiency of 30 kWh per 100 miles and a typical residential rate of $0.16 per kWh, charging an EV for 10,000 miles requires 3,000 kWh and costs approximately $480 per year."
          },
          {
            "q": "Does driving fewer than 10,000 miles reduce EV savings?",
            "a": "Yes. While you save the same percentage per mile (~63%), the absolute dollar savings scale down with lower mileage. For example, at 5,000 miles per year, fuel savings are roughly $403 per year rather than $806."
          },
          {
            "q": "Does this calculation include public fast charging?",
            "a": "No. This calculation uses residential electric rates. Commercial DC fast chargers typically cost between $0.30 and $0.50 per kWh, which increases electricity expenditure compared to home charging."
          }
        ]}
      />
      <EvCost10kMilesView locale="en" />
    </>
  );
}
