import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    return [
      {
        source: '/privacy-policy',
        destination: '/privacy',
        permanent: true,
      },
      {
        source: '/terms-of-service',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/disclaimer',
        destination: '/terms',
        permanent: true,
      },
      {
        source: '/:locale(es|de|fr|pt|ja)/tools',
        destination: '/:locale',
        permanent: false,
      },
      {
        source: '/tools/:slug',
        has: [
          {
            type: 'query',
            key: 'embed',
            value: 'true',
          },
        ],
        destination: '/embed/:slug',
        permanent: true,
      },
      {
        source: '/:locale(es|de|fr|pt|ja)/tools/:slug',
        has: [
          {
            type: 'query',
            key: 'embed',
            value: 'true',
          },
        ],
        destination: '/:locale/embed/:slug',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/tools/:slug*',
        has: [
          {
            type: 'query',
            key: 'embed',
            value: 'true',
          },
        ],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/:locale/tools/:slug*',
        has: [
          {
            type: 'query',
            key: 'embed',
            value: 'true',
          },
        ],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/embed/:slug*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
      {
        source: '/:locale(es|de|fr|pt|ja)/embed/:slug*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
