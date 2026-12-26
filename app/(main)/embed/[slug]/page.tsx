import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getDbData } from '@/lib/db';
import { toolsRegistry } from '@/components/tools/registry';

interface EmbedToolPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const data = getDbData();
  return data.tools.map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata(props: EmbedToolPageProps): Promise<Metadata> {
  const { slug } = await props.params;
  const data = getDbData();
  const tool = data.tools.find((t) => t.slug === slug);
  const baseUrl = 'https://hellotools.net';

  if (!tool) {
    return {
      title: 'Tool Not Found',
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${tool.name} (Embed)`,
    description: tool.seoDescription || tool.description,
    alternates: {
      canonical: `${baseUrl}/tools/${tool.slug}`,
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function EmbedToolPage(props: EmbedToolPageProps) {
  const { slug } = await props.params;
  const data = getDbData();
  const tool = data.tools.find((t) => t.slug === slug);
  const baseUrl = 'https://hellotools.net';

  if (!tool) {
    notFound();
  }

  const ToolComponent = toolsRegistry[slug];

  if (!ToolComponent) {
    notFound();
  }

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
