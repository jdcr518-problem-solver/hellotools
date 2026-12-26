import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { getDbData } from '@/lib/db';
import { getHreflangMap } from '@/lib/i18n';
import { toolsRegistry } from '@/components/tools/registry';
import FAQ from '@/components/FAQ';
import ShareButtons from '@/components/ShareButtons';
import AdBanner from '@/components/AdBanner';
import DisclaimerBox from '@/components/DisclaimerBox';
import ToolInternalLinks from '@/components/ToolInternalLinks';
import { TOOL_LINKING_DATA } from '@/data/tool-linking-data';
import { ChevronRight, Home } from 'lucide-react';
import EmbedWidgetBox from '@/components/EmbedWidgetBox';
import EmiScenariosSection from '@/components/EmiScenariosSection';
import CompoundInterestScenariosSection from '@/components/CompoundInterestScenariosSection';
import SavingsGoalScenariosSection from '@/components/SavingsGoalScenariosSection';
import RetirementScenariosSection from '@/components/RetirementScenariosSection';
import MortgageScenariosSection from '@/components/MortgageScenariosSection';
import AutoLoanScenariosSection from '@/components/AutoLoanScenariosSection';
import AmortizationScenariosSection from '@/components/AmortizationScenariosSection';
import StudentLoanScenariosSection from '@/components/StudentLoanScenariosSection';
import AprScenariosSection from '@/components/AprScenariosSection';
import SalaryScenariosSection from '@/components/SalaryScenariosSection';
import TaxScenariosSection from '@/components/TaxScenariosSection';
import InflationScenariosSection from '@/components/InflationScenariosSection';
import FourOhOneKScenariosSection from '@/components/FourOhOneKScenariosSection';
import FreelancerTaxScenariosSection from '@/components/FreelancerTaxScenariosSection';
import NetWorthScenariosSection from '@/components/NetWorthScenariosSection';
import EvCostScenariosSection from '@/components/EvCostScenariosSection';

interface ToolPageProps {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

// Pre-generate all 71 tool routes at build time
export async function generateStaticParams() {
  const data = getDbData();
  return data.tools.map((tool) => ({
    slug: tool.slug,
  }));
}

// Generate dynamic SEO metadata
export async function generateMetadata(
  props: ToolPageProps
): Promise<Metadata> {
  const resolvedParams = await props.params;
  const resolvedSearchParams = props.searchParams ? await props.searchParams : {};
  const isEmbed = resolvedSearchParams.embed === 'true';
  const data = getDbData();
  const tool = data.tools.find((t) => t.slug === resolvedParams?.slug);
  const baseUrl = 'https://hellotools.net';

  if (!tool) {
    return {
      title: 'Tool Not Found - HelloTools',
    };
  }

  const rawSeoTitle = tool.seoTitle || `${tool.name} - Free Online ${tool.name} | HelloTools`;
  // Strip trailing '| HelloTools' so the layout title.template doesn't produce a double suffix
  const seoTitle = rawSeoTitle.replace(/\s*\|\s*HelloTools\s*$/i, '');
  const seoDescription = tool.seoDescription || tool.description;

  const hreflangLanguages = getHreflangMap(tool.slug);

  if (isEmbed) {
    return {
      title: `${tool.name} (Embed) — HelloTools`,
      description: seoDescription,
      alternates: {
        canonical: `${baseUrl}/tools/${tool.slug}`,
      },
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: tool.keywords,
    alternates: {
      canonical: `${baseUrl}/tools/${tool.slug}`,
      ...(hreflangLanguages ? { languages: hreflangLanguages } : {}),
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: `${baseUrl}/tools/${tool.slug}`,
      type: 'website',
      siteName: 'HelloTools',
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: seoTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: seoDescription,
      images: [`${baseUrl}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function ToolPage(props: ToolPageProps) {
  const resolvedParams = await props.params;
  const resolvedSearchParams = props.searchParams ? await props.searchParams : {};
  const isEmbed = resolvedSearchParams.embed === 'true';
  const data = getDbData();
  const tool = data.tools.find((t) => t.slug === resolvedParams?.slug);
  const baseUrl = 'https://hellotools.net';

  if (!tool) {
    notFound();
  }

  // Resolve linking/disclaimer metadata for this tool (may be undefined for non-priority tools)
  const linking = TOOL_LINKING_DATA[resolvedParams?.slug];

  const ToolComponent = toolsRegistry[resolvedParams?.slug];

  if (isEmbed) {
    return (
      <div className="p-4 bg-transparent">
        {/* DOM-level noindex and canonical link for embedded iframes */}
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={`${baseUrl}/tools/${tool.slug}`} />
        <style dangerouslySetInnerHTML={{ __html: `
          header, footer { display: none !important; }
          body { background: transparent !important; }
          main { padding: 0 !important; }
        ` }} />
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm max-w-2xl mx-auto animate-fade-in">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5 justify-center">
              <span>{tool.name}</span>
            </h3>
          </div>
          <ToolComponent />
          <div className="mt-4 text-center">
            <a 
              href={`${baseUrl}/tools/${tool.slug}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[10px] text-gray-400 hover:text-blue-500 hover:underline transition-colors font-medium"
            >
              Powered by HelloTools
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!ToolComponent) {
    notFound();
  }

  // Category Display Name Mapping
  const categoryNames: Record<string, string> = {
    finance: 'Finance',
    math: 'Math & Time',
    text: 'Text Utilities',
    health: 'Health & Fitness',
    utility: 'Developer & Utility',
  };

  const categoryName = categoryNames[tool.category] || 'Utility';

  // Construct JSON-LD Schema structures
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': [
      {
        '@type': 'ListItem',
        'position': 1,
        'name': 'Home',
        'item': baseUrl,
      },
      {
        '@type': 'ListItem',
        'position': 2,
        'name': categoryName,
        'item': `${baseUrl}/category/${tool.category}`,
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': tool.name,
        'item': `${baseUrl}/tools/${tool.slug}`,
      },
    ],
  };

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': tool.name,
    'url': `${baseUrl}/tools/${tool.slug}`,
    'description': tool.seoDescription || tool.description,
    'applicationCategory': ({ finance: 'FinanceApplication', health: 'HealthApplication', math: 'EducationalApplication', text: 'UtilitiesApplication', utility: 'UtilitiesApplication' })[tool.category] || 'UtilitiesApplication',
    'operatingSystem': 'Any',
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
    },
  };

  const faqsToUse = tool.seoFaqs || tool.faqs || [];
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqsToUse.map((faq) => ({
      '@type': 'Question',
      'name': faq.q,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.a,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Schema Markup Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      {faqsToUse.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800/80 px-4 py-2.5 rounded-xl">
        <Link href="/" className="hover:text-gray-950 dark:hover:text-white flex items-center gap-1">
          <Home className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/category/${tool.category}`} className="hover:text-gray-950 dark:hover:text-white">
          {categoryName}
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-[#f97316] dark:text-blue-400 font-bold truncate">{tool.name}</span>
      </nav>

      {/* Top Advertisement Banner */}
      <AdBanner 
        adCode={process.env.NEXT_PUBLIC_ADSTERRA_BANNER_1 || ''} 
        width={728} 
        height={90} 
      />

      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-blue-100 bg-clip-text text-transparent inline-block">
          {tool.name}
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-blue-200/80 leading-relaxed max-w-3xl">
          {tool.description}
        </p>
      </div>

      {/* Overview Summary Box (AEO Optimization) */}
      {tool.quickAnswer && (
        <div className="mb-8 p-4 rounded-xl bg-orange-50/50 dark:bg-blue-950/20 border border-orange-200/50 dark:border-blue-900/30 text-slate-700 dark:text-blue-200 text-sm leading-relaxed flex items-start gap-2">
          <span className="font-bold text-orange-700 dark:text-orange-400 shrink-0">Summary:</span>
          <span>{tool.quickAnswer}</span>
        </div>
      )}

      {/* Main Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Side: Dynamic Tool Component */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <ToolComponent />
          </div>

          {/* YMYL Disclaimer – only renders for finance/health tools */}
          {linking?.disclaimer && (
            <DisclaimerBox type={linking.disclaimer} compact />
          )}

          {/* Embed Code Widget Box */}
          <EmbedWidgetBox slug={tool.slug} name={tool.name} />

          {/* Under-Calculator Ad banner (300x250) */}
          <AdBanner 
            adCode={process.env.NEXT_PUBLIC_ADSTERRA_BANNER_2 || ''} 
            width={300} 
            height={250} 
          />
        </div>

        {/* Right Side: Sidebar Widgets */}
        <div className="space-y-6">
          {/* Share buttons widget */}
          {resolvedParams?.slug === 'auto-loan-calculator' ? (
            <ShareButtons 
              url={`${baseUrl}/tools/${tool.slug}`} 
              text="Calculate monthly car payments, total loan interest, and amortization with HelloTools Auto Loan Calculator" 
            />
          ) : (
            <ShareButtons />
          )}

          {/* Sidebar Advertisement placeholder (160x600, desktop only) */}
          <div className="hidden lg:block">
            <AdBanner 
              adCode={process.env.NEXT_PUBLIC_ADSTERRA_BANNER_3 || ''} 
              width={160} 
              height={600} 
            />
          </div>
        </div>
      </div>

      {/* Structured SEO / AEO Text Sections */}
      <div className="mt-12 max-w-4xl space-y-10">
        {/* How to Use Section */}
        {tool.seoHowToUse && (
          <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              How to Use {tool.name}
            </h2>
            <div className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 whitespace-pre-line">
              {tool.seoHowToUse}
            </div>
          </section>
        )}

        {/* Formula / How It Works Section */}
        {tool.seoHowItWorks && (
          <section className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {tool.name} Formula / How It Works
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {tool.seoHowItWorks}
            </p>
            {tool.formula && (
              <div className="bg-gray-55/50 bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl border border-gray-150 dark:border-gray-800 font-mono text-[11px] break-words text-gray-700 dark:text-gray-200">
                <span className="text-xs font-bold text-gray-700 dark:text-gray-200 block mb-2 uppercase tracking-wider">Formula:</span>
                {tool.formula}
              </div>
            )}
            {tool.seoExample && (
              <div className="bg-blue-50/20 dark:bg-blue-950/10 border border-blue-100/30 dark:border-blue-900/20 p-5 rounded-xl">
                <span className="text-xs font-bold text-blue-700 dark:text-blue-400 block mb-2 uppercase tracking-wider">Example Calculation:</span>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {tool.seoExample}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Frequently Asked Questions */}
        {faqsToUse.length > 0 && (
          <section>
            <FAQ faqs={faqsToUse} />
          </section>
        )}

        {/* EMI Calculator Scenarios — only rendered for the EMI Calculator page */}
        {resolvedParams?.slug === 'emi-calculator' && (
          <section>
            <EmiScenariosSection />
          </section>
        )}

        {/* Compound Interest Calculator Scenarios — only rendered for the Compound Interest Calculator page */}
        {resolvedParams?.slug === 'compound-interest-calculator' && (
          <section>
            <CompoundInterestScenariosSection />
          </section>
        )}

        {/* Savings Goal Calculator Scenarios — only rendered for the Savings Goal Calculator page */}
        {resolvedParams?.slug === 'savings-goal-calculator' && (
          <section>
            <SavingsGoalScenariosSection />
          </section>
        )}

        {/* Retirement Savings Calculator Scenarios — only rendered for the Retirement Savings Calculator page */}
        {resolvedParams?.slug === 'retirement-calculator' && (
          <section>
            <RetirementScenariosSection />
          </section>
        )}

        {/* Mortgage Calculator Scenarios — only rendered for the Mortgage Calculator page */}
        {resolvedParams?.slug === 'mortgage-calculator' && (
          <section>
            <MortgageScenariosSection />
          </section>
        )}

        {/* Auto Loan Calculator Scenarios — only rendered for the Auto Loan Calculator page */}
        {resolvedParams?.slug === 'auto-loan-calculator' && (
          <section>
            <AutoLoanScenariosSection />
          </section>
        )}

        {/* Amortization Calculator Scenarios — only rendered for the Amortization Calculator page */}
        {resolvedParams?.slug === 'amortization-calculator' && (
          <section>
            <AmortizationScenariosSection />
          </section>
        )}

        {/* Student Loan Calculator Scenarios — only rendered for the Student Loan Calculator page */}
        {resolvedParams?.slug === 'student-loan-calculator' && (
          <section>
            <StudentLoanScenariosSection />
          </section>
        )}

        {/* APR Calculator Scenarios — only rendered for the APR Calculator page */}
        {resolvedParams?.slug === 'apr-calculator' && (
          <section>
            <AprScenariosSection />
          </section>
        )}

        {/* Salary Calculator Scenarios — only rendered for the Salary Calculator page */}
        {resolvedParams?.slug === 'salary-calculator' && (
          <section>
            <SalaryScenariosSection />
          </section>
        )}

        {/* Tax Calculator Scenarios — only rendered for the Tax Calculator page */}
        {resolvedParams?.slug === 'tax-calculator' && (
          <section>
            <TaxScenariosSection />
          </section>
        )}

        {/* Inflation Calculator Scenarios — only rendered for the Inflation Calculator page */}
        {resolvedParams?.slug === 'inflation-calculator' && (
          <section>
            <InflationScenariosSection />
          </section>
        )}

        {/* 401(k) Calculator Scenarios — only rendered for the 401(k) Calculator page */}
        {resolvedParams?.slug === '401k-calculator' && (
          <section>
            <FourOhOneKScenariosSection />
          </section>
        )}

        {/* Freelancer Quarterly Tax Calculator Scenarios — only rendered for the Freelancer Quarterly Tax Calculator page */}
        {resolvedParams?.slug === 'freelancer-tax-calculator' && (
          <section>
            <FreelancerTaxScenariosSection />
          </section>
        )}

        {/* Net Worth Calculator Scenarios — only rendered for the Net Worth Calculator page */}
        {resolvedParams?.slug === 'net-worth-calculator' && (
          <section>
            <NetWorthScenariosSection />
          </section>
        )}

        {/* EV Charging vs Gas Cost Calculator Scenarios — only rendered for the EV Cost Calculator page */}
        {resolvedParams?.slug === 'ev-cost-calculator' && (
          <section>
            <EvCostScenariosSection />
          </section>
        )}

        {/* Related Tools & Internal Linking Hub */}
        {linking ? (
          <section>
            <ToolInternalLinks
              categorySlug={linking.categorySlug}
              categoryName={linking.categoryName}
              relatedToolSlugs={tool.relatedSlugs ?? []}
              articles={linking.articles}
            />
          </section>
        ) : (
          /* Fallback for tools not yet in TOOL_LINKING_DATA */
          <section className="border-t border-gray-100 dark:border-gray-800 pt-8 mt-8">
            <p className="text-xs text-gray-400 text-center">
              More tools available in our{' '}
              <Link href="/tools" className="text-[#f97316] hover:underline font-semibold">
                full calculator directory
              </Link>
              .
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
