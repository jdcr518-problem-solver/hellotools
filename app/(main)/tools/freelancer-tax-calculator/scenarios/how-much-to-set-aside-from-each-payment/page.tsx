import React from 'react';
import { Metadata } from 'next';
import FreelancerTaxSetAsideReserveView from '@/components/scenarios/FreelancerTaxSetAsideReserveView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/freelancer-tax-calculator/scenarios/how-much-to-set-aside-from-each-payment';

export const metadata: Metadata = {
  title: 'How Much Freelancers Should Set Aside for Tax',
  description:
    'Learn how to set aside a consistent percentage from each freelance invoice to cover self-employment tax, federal tax, and quarterly payments.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Much Should I Set Aside From Each Freelance Payment?',
    description:
      'Learn how to establish a consistent percentage reserve from every freelance invoice to reliably cover self-employment tax, federal income tax, and quarterly estimated payments.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Much to Set Aside From Freelance Payment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Much Freelancers Should Set Aside for Tax',
    description:
      'Learn how to set aside a consistent percentage from each freelance invoice to cover self-employment tax, federal tax, and quarterly payments.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FreelancerTaxSetAsideReservePage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"freelancer-tax-calculator"}
        toolName={"Freelancer Quarterly Tax Calculator"}
        scenarioPath={"/tools/freelancer-tax-calculator/scenarios/how-much-to-set-aside-from-each-payment"}
        pageName={"How Much Should I Set Aside From Each Freelance Payment? — HelloTools"}
        faqs={[
          {
            "q": "Is setting aside 25% to 30% enough if I also have state income tax?",
            "a": "In states with moderate to high income tax (such as California, New York, or Oregon), your combined effective tax burden often reaches 25% to 28% of gross revenue at an $80k income level. Setting aside 28% to 30% covers both federal self-employment, federal income, and state obligations comfortably."
          },
          {
            "q": "What if my freelance income fluctuates wildly each month?",
            "a": "A percentage-based system naturally adapts to irregular income. When you bill $10,000 in a busy month, you set aside $2,200 (at 22%). When you bill $2,000 in a slow month, you set aside $440. By the time quarterly payments arrive on April 15, June 15, September 15, and January 15, your reserve account reflects your actual earnings."
          },
          {
            "q": "Does the calculator include self-employment deductions in its reserve calculation?",
            "a": "Yes. The calculator accounts for Schedule SE rules (taxing 92.35% of net profit), computes the 50% deduction of self-employment tax from adjusted gross income, and incorporates your filing status standard deduction before deriving your effective tax rate."
          }
        ]}
      />
      <FreelancerTaxSetAsideReserveView locale="en" />
    </>
  );
}
