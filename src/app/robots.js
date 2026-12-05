import {siteUrl} from '../lib/site';

/**
 * Allow indexing and point crawlers at the sitemap.
 * @return {import('next').MetadataRoute.Robots}
 */
export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: siteUrl + '/sitemap.xml',
    host: siteUrl,
  };
}
