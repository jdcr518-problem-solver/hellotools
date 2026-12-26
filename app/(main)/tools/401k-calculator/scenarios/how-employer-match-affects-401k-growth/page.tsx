import React from 'react';
import { Metadata } from 'next';
import FourOhOneKEmployerMatchView from '@/components/scenarios/FourOhOneKEmployerMatchView';
import ScenarioJsonLd from '@/components/scenarios/ScenarioJsonLd';

const PATH = '/tools/401k-calculator/scenarios/how-employer-match-affects-401k-growth';

export const metadata: Metadata = {
  title: 'How Employer Match Affects Your 401(k) Growth',
  description:
    'See how employer matching contributions boost your 401(k) savings and compound into significant extra retirement wealth over time.',
  alternates: {
    canonical: `https://hellotools.net${PATH}`,
  },
  openGraph: {
    title: 'How Employer Match Affects Your 401(k) Growth',
    description:
      'Discover how company matching contributions provide an immediate boost to your savings and compound into hundreds of thousands of dollars in extra retirement wealth.',
    url: `https://hellotools.net${PATH}`,
    type: 'website',
    siteName: 'HelloTools',
    images: [
      {
        url: 'https://hellotools.net/og-image.png',
        width: 1200,
        height: 630,
        alt: 'How Employer Match Affects Your 401(k) Growth',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How Employer Match Affects Your 401(k) Growth',
    description:
      'See how employer matching contributions boost your 401(k) savings and compound into significant extra retirement wealth over time.',
    images: ['https://hellotools.net/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function FourOhOneKEmployerMatchPage() {
  return (
    <>
      <ScenarioJsonLd
        toolSlug={"401k-calculator"}
        toolName={"401(k) Calculator"}
        scenarioPath={"/tools/401k-calculator/scenarios/how-employer-match-affects-401k-growth"}
        pageName={"How Employer Match Affects Your 401(k) Growth — HelloTools"}
        faqs={[
          {
            "q": "What is a typical employer 401(k) match formula?",
            "a": "The most common corporate matching formula in the United States is 50% of employee contributions up to 6% of salary (an effective 3% match). Another common variation is a 100% dollar-for-dollar match up to 3% to 5% of pay."
          },
          {
            "q": "How does the calculator compute employer matching contributions?",
            "a": "The calculator identifies the matched portion of your contribution as the lesser of your employee contribution rate and the employer match cap percentage. It then multiplies that matched percentage by the employer match rate and your annual salary: salary × min(employeePct, matchLimitPct) × (matchPct / 100)."
          },
          {
            "q": "Do employer match contributions count toward the 2026 IRS $24,500 contribution limit?",
            "a": "No. The 2026 elective deferral limit of $24,500 applies exclusively to employee contributions. Employer contributions count toward the broader overall Section 415(c) annual additions limit, which is significantly higher ($70,000 in recent tax years)."
          },
          {
            "q": "Why does the employer match generate so much investment growth in the simulation?",
            "a": "Because the employer match is deposited each year alongside employee contributions and compounded over decades at the assumed 7% annual return. Over 35 years, compound interest on the $108,832 in company matches produces $269,758 in additional investment gains."
          }
        ]}
      />
      <FourOhOneKEmployerMatchView locale="en" />
    </>
  );
}
