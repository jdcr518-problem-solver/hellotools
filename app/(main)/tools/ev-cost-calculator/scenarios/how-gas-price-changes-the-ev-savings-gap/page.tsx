import React from 'react';
import { Metadata } from 'next';
import EvCostGasPriceImpactView from '@/components/scenarios/EvCostGasPriceImpactView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/ev-cost-calculator/scenarios/how-gas-price-changes-the-ev-savings-gap';

export const metadata: Metadata = {
  title: 'How Gas Prices Change EV Cost Savings',
  description:
    'Examine how gasoline pump prices from $2.75 to $5.00 per gallon expand or compress the annual savings gap between EVs and gasoline cars.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Gas Price Changes the EV Savings Gap – Fuel Price Analysis',
    description:
      'Detailed sensitivity analysis measuring how pump price fluctuations alter annual fuel costs and multi-year EV savings.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Gas Price Changes the EV Savings Gap',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Gas Prices Change EV Cost Savings',
    description:
      'Examine how gasoline pump prices from $2.75 to $5.00 per gallon expand or compress the annual savings gap between EVs and gasoline cars.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function HowGasPriceChangesEvSavingsGapPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"ev-cost-calculator"}
        toolName={"EV Charging vs Gas Cost Calculator"}
        scenarioPath={"/tools/ev-cost-calculator/scenarios/how-gas-price-changes-the-ev-savings-gap"}
        pageName={"How Gas Price Changes the EV Savings Gap – Fuel Price Analysis"}
        faqs={[
          {
            "q": "How low would gas prices need to drop for a gas car to be cheaper?",
            "a": "With electricity at $0.16/kWh and an EV using 30 kWh/100 miles ($0.048/mile), gasoline would need to drop below $1.34 per gallon for a 28 MPG vehicle to match the EV fuel cost per mile."
          },
          {
            "q": "How do gas price spikes affect 5-year savings?",
            "a": "At $3.60/gallon, 5-year fuel savings are $4,834. If gasoline averages $4.50/gallon over that period, cumulative 5-year fuel savings exceed $6,700, representing nearly $1,900 in additional savings."
          },
          {
            "q": "Does a higher MPG gas car close the savings gap?",
            "a": "Yes. A 45 MPG hybrid burning $3.60 gas costs $960 per year ($0.080/mile), narrowing the annual fuel savings gap against the EV from $967 down to $384."
          }
        ]}
      />
      <EvCostGasPriceImpactView locale="en" />
    </>
  );
}
