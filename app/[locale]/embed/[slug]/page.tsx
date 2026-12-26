import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { toolsRegistry } from '@/components/tools/registry';
import {
  isValidLocale,
  getLocaleConfig,
  DEFAULT_LOCALE,
  NON_DEFAULT_LOCALES,
  PILOT_TOOLS,
  isPilotTool,
  Locale,
} from '@/lib/i18n';
import { getToolTranslation } from '@/lib/pilot-translations';

interface LocaleEmbedToolPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ locale: string; slug: string }[]> {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of NON_DEFAULT_LOCALES) {
    for (const slug of PILOT_TOOLS) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export async function generateMetadata(props: LocaleEmbedToolPageProps): Promise<Metadata> {
  const { locale, slug } = await props.params;

  if (!isValidLocale(locale) || locale === DEFAULT_LOCALE || !isPilotTool(slug)) {
    return {
      title: 'Tool Not Found',
      robots: { index: false, follow: false },
    };
  }

  const content = getToolTranslation(slug, locale as Locale);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hellotools.net';

  return {
    title: `${content.name} (Embed)`,
    description: content.seoDescription || content.description,
    alternates: {
      canonical: `${baseUrl}/${locale}/tools/${slug}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function LocaleEmbedToolPage(props: LocaleEmbedToolPageProps) {
  const { locale, slug } = await props.params;

  if (!isValidLocale(locale) || locale === DEFAULT_LOCALE || !isPilotTool(slug)) {
    notFound();
  }

  const ToolComponent = toolsRegistry[slug];

  if (!ToolComponent) {
    notFound();
  }

  const currentLocale = locale as Locale;
  const config = getLocaleConfig(currentLocale);
  const content = getToolTranslation(slug, currentLocale);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://hellotools.net';

  return (
    <div className="p-4 bg-transparent">
      <style
        dangerouslySetInnerHTML={{
          __html: `
          header, footer { display: none !important; }
          body { background: transparent !important; }
          main { padding: 0 !important; }
        `,
        }}
      />
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm max-w-2xl mx-auto animate-fade-in">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-1.5 justify-center">
            <span>{content.name}</span>
          </h3>
        </div>
        <ToolComponent />
        <div className="mt-4 text-center">
          <a
            href={`${baseUrl}/${locale}/tools/${slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] text-gray-400 hover:text-blue-500 hover:underline transition-colors font-medium"
          >
            Powered by HelloTools ({config.nativeName})
          </a>
        </div>
      </div>
    </div>
  );
}
