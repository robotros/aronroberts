/** @type {import('next').NextConfig} */
const isProduction = process.env.NODE_ENV === 'production';

const securityHeaders = [
  {key: 'X-Content-Type-Options', value: 'nosniff'},
  {key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin'},
  {key: 'X-Frame-Options', value: 'DENY'},
  {key: 'X-DNS-Prefetch-Control', value: 'off'},
  {key: 'Cross-Origin-Opener-Policy', value: 'same-origin'},
  {key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()'},
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data:",
      "connect-src 'self'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "object-src 'none'",
      'upgrade-insecure-requests',
    ].join('; '),
  },
];

if (isProduction) {
  securityHeaders.push({
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains',
  });
}

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/author/freedom-day',
        destination: '/author/false-continuity',
        permanent: true,
      },
      {
        source: '/portfolio',
        destination: '/professional',
        permanent: true,
      },
      {
        source: '/portfolio/:path*',
        destination: '/professional/:path*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        source: '/llms.txt',
        headers: [
          {key: 'Content-Type', value: 'text/markdown; charset=utf-8'},
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {key: 'Content-Type', value: 'text/markdown; charset=utf-8'},
        ],
      },
    ];
  },
};

module.exports = nextConfig;
