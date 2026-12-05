const siteUrl = 'https://aronroberts.com';

const sameAs = [
  'https://www.linkedin.com/in/aronroberts',
  'https://github.com/robotros',
];

/**
 * Shared title, description, canonical, and social tags for one path.
 * @param {{title: string, description: string, path: string, image?: string, canonical?: string}} page
 * @return {import('next').Metadata}
 */
function pageMeta({title, description, path, image, canonical}) {
  const picture = image || '/brand/mark.webp';
  return {
    title,
    description,
    alternates: {canonical: canonical || path},
    openGraph: {
      title,
      description,
      url: canonical || path,
      siteName: 'Aron Roberts',
      type: 'website',
      locale: 'en_US',
      images: [{url: picture, alt: title}],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: [picture],
    },
  };
}

const months = {
  January: '01',
  February: '02',
  March: '03',
  April: '04',
  May: '05',
  June: '06',
  July: '07',
  August: '08',
  September: '09',
  October: '10',
  November: '11',
  December: '12',
};

/**
 * @param {string} when Display date such as "December 21, 2025".
 * @return {string|undefined}
 */
function isoDate(when) {
  const match = /^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/.exec(when);
  if (!match || !months[match[1]]) {
    return undefined;
  }
  return match[3] + '-' + months[match[1]] + '-' + match[2].padStart(2, '0');
}

/**
 * schema.org Book for a catalog entry. Unpublished books omit datePublished.
 * @param {{title: string, cover?: string}} work
 * @param {{slug: string, title: string, description: string, status: string, when?: string, ubl?: string|null}} book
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
    description: book.description,
    image: work.cover ? siteUrl + work.cover : undefined,
    inLanguage: 'en',
    genre: work.kind === 'Trilogy' ? undefined : work.kind,
    isPartOf: {
      '@type': 'BookSeries',
      name: work.title,
      url: siteUrl + '/author/' + work.slug,
    },
  };
  if (book.ubl) {
    data.offers = {
      '@type': 'Offer',
      url: book.ubl,
      availability: book.status === 'Preorder'
        ? 'https://schema.org/PreOrder'
        : 'https://schema.org/InStock',
    };
  }
  if (book.status === 'Published' && book.when) {
    data.datePublished = isoDate(book.when);
  }
  return data;
}

/**
 * @param {{title: string, slug: string, summary: string, cover?: string, books: {title: string, slug: string}[]}} work
 * @return {object}
 */
function seriesJsonLd(work) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BookSeries',
    name: work.title,
    url: siteUrl + '/author/' + work.slug,
    description: work.summary,
    image: work.cover ? siteUrl + work.cover : undefined,
    author: {
      '@type': 'Person',
      name: 'Aron Roberts',
      url: siteUrl,
    },
    hasPart: work.books.map((book) => ({
      '@type': 'Book',
      name: book.title,
      url: siteUrl + '/author/' + book.slug,
    })),
  };
}

/**
 * @param {{name: string, path: string}[]} items
 * @return {object}
 */
function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: siteUrl + item.path,
    })),
  };
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Aron Roberts',
  jobTitle: 'Information Technology Application Manager',
  description: 'IT applications leader and fiction author.',
  url: siteUrl,
  worksFor: {
    '@type': 'Organization',
    name: 'Vytalogy Wellness',
  },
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

export {
  siteUrl,
  sameAs,
  pageMeta,
  bookJsonLd,
  seriesJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
  websiteJsonLd,
};
