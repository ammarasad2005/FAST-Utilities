/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  poweredByHeader: false,
  headers: async () => [
    {
      source: '/data/:path*',
      headers: [
        // Short TTL (60s) + stale-while-revalidate so schedule updates
        // propagate to the edge quickly without sacrificing cache hits.
        { key: 'Cache-Control', value: 'public, max-age=60, stale-while-revalidate=300' },
      ],
    },
  ],
};

module.exports = nextConfig;
