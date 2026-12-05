const siteUrl = 'https://aronroberts.com';

const sameAs = [
  'https://www.linkedin.com/in/aronroberts',
  'https://github.com/robotros',
];

/**
 * Shared title, description, canonical, and social tags for one path.
 * @param {{title: string, description: string, path: string, image?: string}} page
 * @return {import('next').Metadata}
 */
function pageMeta({title, description, path, image}) {
  const picture = image || '/brand/mark.webp';
  return {
    title,
    description,
    alternates: {canonical: path},
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Aron Roberts',
      type: 'website',
      locale: 'en_US',
      images: [picture],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [picture],
    },
  };
}

/**
 * Paperback ISBN when the sales sheet lists one, otherwise the ebook ISBN.
 * @param {{editions?: {format: string, isbn?: string}[]}} book
 * @return {string|undefined}
 */
function listedIsbn(book) {
  const editions = book.editions || [];
  const paperback = editions.find((edition) => edition.format === 'Paperback' && edition.isbn);
  const ebook = editions.find((edition) => edition.format === 'Ebook' && edition.isbn);
  return (paperback || ebook || {}).isbn;
}

/**
 * schema.org Book for a catalog entry. Unpublished books omit datePublished.
 * @param {{title: string, cover?: string}} work
 * @param {{slug: string, editions?: {format: string, isbn?: string}[], description: string, status: string, when?: string, ubl?: string|null, blurb?: string, cover?: string}} book
 * @return {object}
 */
function bookJsonLd(work, book) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    author: {
      '@type': 'Person',
      name: 'Aron Roberts',
      url: siteUrl,
    },
    url: siteUrl + '/author/' + book.slug,
    description: book.blurb || book.description,
    image: book.cover || work.cover ? siteUrl + (book.cover || work.cover) : undefined,
    isPartOf: {
      '@type': 'BookSeries',
      name: work.title,
    },
    sameAs: book.ubl || undefined,
    isbn: listedIsbn(book),
  };
  if (book.status === 'Published' && book.when) {
    const parsed = new Date(book.when);
    if (!Number.isNaN(parsed.getTime())) {
      data.datePublished = parsed.toISOString().slice(0, 10);
    }
  }
  return data;
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Aron Roberts',
  jobTitle: 'IT Applications Leader',
  url: siteUrl,
  sameAs,
  homeLocation: {
    '@type': 'Place',
    name: 'Whittier, California',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Aron Roberts',
  url: siteUrl,
  description: 'IT applications leadership and fiction by Aron Roberts.',
};

export {siteUrl, sameAs, pageMeta, bookJsonLd, personJsonLd, websiteJsonLd};
