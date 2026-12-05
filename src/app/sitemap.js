import {works} from '../content/books';
import {siteUrl} from '../lib/site';

/**
 * Public routes for search engines.
 * @return {import('next').MetadataRoute.Sitemap}
 */
export default function sitemap() {
  const paths = [
    '/',
    '/professional',
    '/professional/Bio',
    '/professional/Credentials',
    '/author',
    '/author/bio',
  ];
  works.forEach((work) => {
    paths.push('/author/' + work.slug);
    work.books.forEach((book) => {
      paths.push('/author/' + book.slug);
      if (book.characters && book.characters.length > 0) {
        paths.push('/author/' + book.slug + '/characters');
      }
    });
  });
  return paths.map((path) => ({
    url: siteUrl + path,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
