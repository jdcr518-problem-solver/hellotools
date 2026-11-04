import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { getDbData } from '@/lib/db';
import AdBanner from '@/components/AdBanner';
import DisclaimerBox from '@/components/DisclaimerBox';
import BlogToolCTA from '@/components/BlogToolCTA';
import ToolInternalLinks from '@/components/ToolInternalLinks';
import type { RelatedArticle } from '@/components/ToolInternalLinks';
import { ChevronRight, Home, Calendar, Clock, ArrowLeft } from 'lucide-react';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// ─── Per-post linking configuration ────────────────────────────────────────
// Defines the CTA tool, disclaimer type, related tools, and related articles
// for each blog post. Only posts listed here get the enhanced linking blocks;
// others render unchanged.

interface PostLinkingConfig {
  /** Category slug used in "Back to Hub" link */
  categorySlug: string;
  categoryName: string;
  /** Show this disclaimer before the article conclusion */
  disclaimer: 'finance' | 'health' | null;
  /** BlogToolCTA props — the primary calculator linked at the top of the article */
  cta: {
    toolSlug: string;
    toolName: string;
    description: string;
    badge?: string;
  };
  /** Up to 4 related tool slugs for the bottom section */
  relatedToolSlugs: string[];
  /** Related articles (other blog posts) */
  relatedArticles: RelatedArticle[];
}

const POST_LINKING: Record<string, PostLinkingConfig> = {
  'how-much-house-can-i-afford': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: 'mortgage-calculator',
      toolName: 'Mortgage Calculator',
      description:
        'Calculate your estimated monthly payment, loan amortization, property taxes, and total interest.',
      badge: 'Interactive Mortgage Tool',
    },
    relatedToolSlugs: [
      'mortgage-calculator',
      'salary-calculator',
      'amortization-calculator',
      'emi-calculator',
    ],
    relatedArticles: [
      {
        slug: 'apr-vs-interest-rate-difference-explained',
        title: 'APR vs. Stated Interest Rate: Why the Difference Matters on Your Loan',
        readingTime: '4 min read',
      },
      {
        slug: 'how-to-calculate-loan-amortization-schedule',
        title: 'How to Calculate a Loan Amortization Schedule Step-by-Step',
        readingTime: '5 min read',
      },
    ],
  },
  'how-to-calculate-loan-amortization-schedule': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: 'amortization-calculator',
      toolName: 'Loan Amortization Schedule Calculator',
      description:
        'Generate a full month-by-month breakdown of principal, interest, and outstanding balance for any loan.',
      badge: 'Interactive Calculator',
    },
    relatedToolSlugs: [
      'amortization-calculator',
      'emi-calculator',
      'mortgage-calculator',
      'auto-loan-calculator',
    ],
    relatedArticles: [
      {
        slug: 'apr-vs-interest-rate-difference-explained',
        title: 'APR vs. Stated Interest Rate: Why the Difference Matters on Your Loan',
        readingTime: '4 min read',
        snippet: 'Understand the real cost of a loan beyond the headline rate.',
      },
      {
        slug: 'how-much-will-401k-be-worth-at-65',
        title: 'How Much Will My 401(k) Be Worth at Age 65?',
        readingTime: '5 min read',
      },
    ],
  },

  'apr-vs-interest-rate-difference-explained': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: 'apr-calculator',
      toolName: 'APR Calculator',
      description:
        'Calculate the Annual Percentage Rate of any loan including fees and closing costs.',
      badge: 'Try the Free APR Tool',
    },
    relatedToolSlugs: [
      'apr-calculator',
      'emi-calculator',
      'mortgage-calculator',
      'auto-loan-calculator',
    ],
    relatedArticles: [
      {
        slug: 'how-to-calculate-loan-amortization-schedule',
        title: 'How to Calculate a Loan Amortization Schedule Step-by-Step',
        readingTime: '5 min read',
      },
      {
        slug: 'choose-best-personal-loan',
        title: 'How to Choose the Best Personal Loan for Your Needs',
        readingTime: '6 min read',
      },
    ],
  },

  'choose-best-personal-loan': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: 'emi-calculator',
      toolName: 'EMI / Loan Calculator',
      description:
        'Compare monthly installments for different loan amounts, rates, and tenures instantly.',
      badge: 'Compare Loan Scenarios',
    },
    relatedToolSlugs: [
      'emi-calculator',
      'simple-interest-calculator',
      'apr-calculator',
      'amortization-calculator',
    ],
    relatedArticles: [
      {
        slug: 'apr-vs-interest-rate-difference-explained',
        title: 'APR vs. Stated Interest Rate: Why the Difference Matters',
        readingTime: '4 min read',
      },
      {
        slug: 'how-to-calculate-loan-amortization-schedule',
        title: 'How to Calculate a Loan Amortization Schedule',
        readingTime: '5 min read',
      },
    ],
  },

  'understanding-tax-brackets': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: 'tax-calculator',
      toolName: 'Income Tax Calculator',
      description:
        'Estimate your effective tax rate and annual tax liability across different income levels.',
      badge: 'Estimate Your Tax',
    },
    relatedToolSlugs: [
      'tax-calculator',
      'salary-calculator',
      'freelancer-tax-calculator',
      'retirement-calculator',
    ],
    relatedArticles: [
      {
        slug: 'how-much-will-401k-be-worth-at-65',
        title: 'How Much Will My 401(k) Be Worth at Age 65?',
        readingTime: '5 min read',
      },
      {
        slug: 'choose-best-personal-loan',
        title: 'How to Choose the Best Personal Loan for Your Needs',
        readingTime: '6 min read',
      },
    ],
  },

  'how-much-will-401k-be-worth-at-65': {
    categorySlug: 'finance',
    categoryName: 'Finance',
    disclaimer: 'finance',
    cta: {
      toolSlug: '401k-calculator',
      toolName: '401(k) Retirement Calculator',
      description:
        'Project the future value of your retirement account with employer match, contribution rate, and expected return.',
      badge: 'Project Your 401(k)',
    },
    relatedToolSlugs: [
      '401k-calculator',
      'retirement-calculator',
      'compound-interest-calculator',
      'savings-goal-calculator',
    ],
    relatedArticles: [
      {
        slug: 'understanding-tax-brackets',
        title: 'Understanding Progressive Tax Brackets Simply',
        readingTime: '4 min read',
      },
      {
        slug: 'how-to-calculate-loan-amortization-schedule',
        title: 'How to Calculate a Loan Amortization Schedule',
        readingTime: '5 min read',
      },
    ],
  },
};

// ─── Static params ──────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const data = getDbData();
  return data.blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata(
  props: BlogPostPageProps
): Promise<Metadata> {
  const resolvedParams = await props.params;
  const data = getDbData();
  const post = data.blogs.find((b) => b.slug === resolvedParams.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const baseUrl = 'https://hellotools.net';
  const postUrl = `${baseUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.keyword,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      url: postUrl,
      type: 'article',
      publishedTime: post.date,
      siteName: 'HelloTools',
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
      images: [`${baseUrl}/og-image.png`],
    },
  };
}

// ─── Page component ───────────────────────────────────────────────────────────

export default async function BlogPostPage(props: BlogPostPageProps) {
  const resolvedParams = await props.params;
  const data = getDbData();
  const post = data.blogs.find((b) => b.slug === resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const baseUrl = 'https://hellotools.net';
  const postUrl = `${baseUrl}/blog/${post.slug}`;

  // Resolve per-post linking config (undefined for posts not yet configured)
  const linking = POST_LINKING[resolvedParams.slug];

  // Parse publish date to ISO if valid
  let isoDate = post.date;
  try {
    const parsed = Date.parse(post.date);
    if (!isNaN(parsed)) {
      isoDate = new Date(parsed).toISOString();
    }
  } catch (e) {
    // fallback to original date string
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}/blog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: postUrl,
      },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    datePublished: isoDate,
    dateModified: isoDate,
    author: {
      '@type': 'Person',
      name: 'Abdul Rehman',
      url: `${baseUrl}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'HelloTools',
      url: baseUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/icon.png`,
      },
    },
    image: `${baseUrl}/og-image.png`,
    keywords: post.keyword,
  };

  // Other posts for sidebar (exclude current)
  const otherPosts = data.blogs.filter((b) => b.slug !== resolvedParams.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 mb-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800/80 px-4 py-2.5 rounded-xl">
        <Link href="/" className="hover:text-gray-950 dark:hover:text-white flex items-center gap-1">
          <Home className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/blog" className="hover:text-gray-950 dark:hover:text-white">
          Blog
        </Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-[#f97316] dark:text-blue-400 font-bold truncate max-w-[200px] sm:max-w-[400px]">
          {post.title}
        </span>
      </nav>

      {/* Top Banner Advertisement */}
      <AdBanner
        adCode={process.env.NEXT_PUBLIC_ADSTERRA_BANNER_1 || ''}
        width={728}
        height={90}
      />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start my-6">
        {/* Main Article Content */}
        <article className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* Article Header */}
          <div className="border-b border-gray-100 dark:border-gray-850 pb-6 mb-6">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gray-950 dark:text-white leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-xs text-gray-400 mt-4">
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#f97316]" />
                <span>{post.date}</span>
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-blue-500" />
                <span>{post.readingTime}</span>
              </span>
              {post.keyword && (
                <span className="bg-[#f97316]/10 text-[#f97316] px-2 py-0.5 rounded font-bold uppercase text-[9px] tracking-wider ml-auto">
                  {post.keyword}
                </span>
              )}
            </div>
          </div>

          {/* Early Tool CTA Box – renders before the article body */}
          {linking?.cta && (
            <BlogToolCTA
              toolSlug={linking.cta.toolSlug}
              toolName={linking.cta.toolName}
              description={linking.cta.description}
              badge={linking.cta.badge}
            />
          )}

          {/* HTML Rich Text Body */}
          <div
            className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed space-y-4"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* YMYL Disclaimer inside article (finance/health posts only) */}
          {linking?.disclaimer && (
            <DisclaimerBox type={linking.disclaimer} className="mt-8" />
          )}

          {/* Rectangle below content (300x250) */}
          <AdBanner
            adCode={process.env.NEXT_PUBLIC_ADSTERRA_BANNER_2 || ''}
            width={300}
            height={250}
          />

          {/* Bottom Internal Linking Hub */}
          {linking && (
            <div className="mt-4">
              <ToolInternalLinks
                categorySlug={linking.categorySlug}
                categoryName={linking.categoryName}
                relatedToolSlugs={linking.relatedToolSlugs}
                articles={linking.relatedArticles}
              />
            </div>
          )}

          <div className="mt-8 border-t border-gray-100 dark:border-gray-850 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a3c5e] dark:text-blue-400 hover:text-[#f97316] dark:hover:text-[#f97316] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all articles</span>
            </Link>
          </div>
        </article>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          {/* Other Articles list */}
          {otherPosts.length > 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-sm text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-2 mb-3">
                Other Reads
              </h3>
              <div className="space-y-4">
                {otherPosts.map((other) => (
                  <div key={other.slug} className="group">
                    <h4 className="font-bold text-xs text-gray-800 dark:text-gray-200 group-hover:text-[#f97316] dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                      <Link href={`/blog/${other.slug}`}>{other.title}</Link>
                    </h4>
                    <span className="text-[10px] text-gray-400 mt-1 block">{other.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
