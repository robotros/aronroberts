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
    priority: priorityFor(path),
  }));
}

/**
 * Published book and the two front doors rank above character lists.
 * @param {string} path
 * @return {number}
 */
function priorityFor(path) {
  if (path === '/') {
    return 1;
  }
  if (path === '/author' || path === '/author/cities-of-stone' || path === '/author/the-fractured-city' || path === '/professional') {
    return 0.8;
  }
  if (path.endsWith('/characters')) {
    return 0.4;
  }
  return 0.6;
}
