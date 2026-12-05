/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/author/freedom-day',
        destination: '/author/false-continuity',
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
