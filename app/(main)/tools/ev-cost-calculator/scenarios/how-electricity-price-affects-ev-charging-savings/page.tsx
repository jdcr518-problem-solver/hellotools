import React from 'react';
import { Metadata } from 'next';
import EvCostElectricityPriceImpactView from '@/components/scenarios/EvCostElectricityPriceImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/ev-cost-calculator/scenarios/how-electricity-price-affects-ev-charging-savings';

export const metadata: Metadata = {
  title: 'How Electricity Rates Affect EV Savings',
  description:
    'Discover how residential electricity rates from $0.08 to $0.36 per kWh affect annual EV charging expenses, cost per mile, and net savings versus gasoline.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Electricity Price Affects EV Charging Savings – Utility Rate Analysis',
    description:
      'Sensitivity analysis comparing EV charging expenses against gas car fuel costs across multiple electricity utility price points.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Electricity Price Affects EV Charging Savings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Electricity Rates Affect EV Savings',
    description:
      'Discover how residential electricity rates from $0.08 to $0.36 per kWh affect annual EV charging expenses, cost per mile, and net savings versus gasoline.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowElectricityPriceAffectsEvChargingSavingsPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"ev-cost-calculator"}
        toolName={"EV Charging vs Gas Cost Calculator"}
        scenarioPath={"/tools/ev-cost-calculator/scenarios/how-electricity-price-affects-ev-charging-savings"}
        pageName={"How Electricity Price Affects EV Charging Savings – Utility Rate Analysis"}
        faqs={[
          {
            "q": "At what electricity price does an EV cost the same as a gas car?",
            "a": "With gasoline at $3.60 per gallon and a 28 MPG vehicle ($0.129/mile), an EV using 30 kWh per 100 miles reaches parity at approximately $0.43 per kWh. Below $0.43/kWh, the EV is cheaper per mile to fuel."
          },
          {
            "q": "How does off-peak charging affect these numbers?",
            "a": "Many electric utilities offer time-of-use (TOU) plans with overnight rates as low as $0.08 to $0.10 per kWh. Charging exclusively during off-peak hours can increase annual fuel savings from ~$967 to over $1,200 per year."
          },
          {
            "q": "Are public fast chargers more expensive than home charging?",
            "a": "Yes. DC fast-charging networks typically charge between $0.30 and $0.50 per kWh, plus idle or session fees. Relying primarily on public fast chargers substantially narrows the fuel savings gap compared to home overnight charging."
          }
        ]}
      />
      <EvCostElectricityPriceImpactView locale="en" />
    </>
  );
}
