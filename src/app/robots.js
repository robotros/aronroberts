import {siteUrl} from '../lib/site';

/**
 * Allow indexing for search and AI crawlers, and point them at the sitemap.
 * @return {import('next').MetadataRoute.Robots}
 */
export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'ClaudeBot', 'anthropic-ai', 'PerplexityBot', 'Applebot-Extended'],
        allow: '/',
      },
    ],
    sitemap: siteUrl + '/sitemap.xml',
    host: siteUrl,
  };
}
