import React from 'react';
import { Metadata } from 'next';
import CiCompoundingFrequencyView from '@/components/scenarios/CiCompoundingFrequencyView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/compound-interest-calculator/scenarios/ci-compounding-frequency';

export const metadata: Metadata = {
  title: 'How Compounding Frequency Affects Your Final Balance',
  description:
    'Compare the final balance of $5,000 at 8% for 15 years when compounded annually, quarterly, monthly, and daily. Explains the difference between nominal rate and effective annual rate (EAR) with a worked numerical example.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Compounding Frequency Affects Your Final Balance',
    description:
      'Annual vs. quarterly vs. monthly vs. daily compounding on $5,000 at 8% for 15 years — worked example and comparison table.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Compounding frequency comparison',
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function CiCompoundingFrequencyPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"compound-interest-calculator"}
        toolName={"Compound Interest Calculator"}
        scenarioPath={"/tools/compound-interest-calculator/scenarios/ci-compounding-frequency"}
        pageName={"How Compounding Frequency Affects Your Final Balance"}
        faqs={[
          {
            "q": "What is the difference between nominal rate and effective annual rate (EAR)?",
            "a": "The nominal rate (also called the stated or annual percentage rate) is the rate before compounding effects are included. The effective annual rate (EAR) accounts for compounding within the year. For a nominal rate of 8% compounded monthly, the EAR is (1 + 0.08/12)^12 − 1 ≈ 8.30%. The HelloTools calculator takes a nominal annual rate as input."
          },
          {
            "q": "Which compounding frequency should I choose in the calculator?",
            "a": "Match the compounding convention used by your actual account. Most savings accounts compound daily; many term deposits or CDs compound quarterly or annually. Check your account agreement or ask your bank."
          },
          {
            "q": "Does daily compounding produce the maximum possible balance?",
            "a": "Daily compounding is the most frequent option offered by the calculator and produces the highest balance for a given nominal rate. Continuous compounding (a mathematical limit) would be marginally higher, but real-world accounts do not typically compound continuously."
          },
          {
            "q": "Why are all results shown before tax?",
            "a": "Interest income is taxable in most jurisdictions. The calculator shows gross (pre-tax) returns. Your net return will depend on your applicable tax rate, account type (e.g. tax-deferred retirement account), and local regulations."
          }
        ]}
      />
      <CiCompoundingFrequencyView locale="en" />
    </>
  );
}
