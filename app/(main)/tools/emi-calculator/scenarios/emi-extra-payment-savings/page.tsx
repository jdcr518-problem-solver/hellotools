import React from 'react';
import { Metadata } from 'next';
import EmiExtraPaymentView from '@/components/scenarios/EmiExtraPaymentView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';
import { getScenarioHreflangMap } from '@/lib/i18n';

const PATH = '/tools/emi-calculator/scenarios/emi-extra-payment-savings';
const hreflangLanguages = getScenarioHreflangMap(PATH);

export const metadata: Metadata = {
  title: 'Extra Loan Payments: Interest Savings Guide',
  description:
    'Learn how an extra monthly payment above your standard EMI reduces your loan repayment period and total interest. Worked example with a comparison table.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
    languages: hreflangLanguages,
  },
  openGraph: {
    title: 'How Much Interest Can I Save by Paying Extra Each Month?',
    description:
      'Worked example showing how an additional $100/month on top of your EMI shortens the loan term and reduces total interest paid.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Extra EMI payment savings',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Extra Loan Payments: Interest Savings Guide',
    description:
      'Learn how an extra monthly payment above your standard EMI reduces your loan repayment period and total interest. Worked example with a comparison table.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function EmiExtraPaymentPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"emi-calculator"}
        toolName={"EMI / Loan Calculator"}
        scenarioPath={"/tools/emi-calculator/scenarios/emi-extra-payment-savings"}
        pageName={"How Much Interest Can I Save by Paying Extra Each Month?"}
        faqs={[
          {
            "q": "Does 100% of the extra amount go toward reducing principal?",
            "a": "Yes, because the scheduled monthly EMI already covers the required interest for that period. Any additional amount directly lowers the principal."
          },
          {
            "q": "Can I make lump-sum prepayments instead of monthly additions?",
            "a": "Yes. An occasional lump-sum payment has a very similar compounding benefit, particularly when made early in the loan tenure."
          },
          {
            "q": "Do banks charge prepayment fees?",
            "a": "Many consumer and auto loans permit partial prepayment with zero penalty, but terms vary. Review your agreement carefully."
          },
          {
            "q": "Does an extra payment lower my next scheduled EMI?",
            "a": "Usually lenders keep the monthly payment the same and shorten the remaining term. Some allow tenure retention with a recast EMI."
          },
          {
            "q": "Does the live EMI Calculator show prepayment savings?",
            "a": "The main EMI Calculator displays standard schedules; this scenario page models the voluntary prepayment advantage."
          }
        ]}
      />
      <EmiExtraPaymentView locale="en" />
    </>
  );
}
