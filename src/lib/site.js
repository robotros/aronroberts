const siteUrl = 'https://aronroberts.com';

const sameAs = [
  'https://www.linkedin.com/in/aronroberts',
  'https://github.com/robotros',
];

const ogImages = {
  '/brand/mark.webp': '/og/site.png',
  '/covers/cities-of-stone.webp': '/og/cities-of-stone.png',
  '/covers/the-fractured-city.webp': '/og/the-fractured-city.png',
  '/covers/the-unbroken-keep.webp': '/og/the-unbroken-keep.png',
  '/covers/false-continuity.webp': '/og/false-continuity.png',
  '/covers/deception-day.webp': '/og/deception-day.png',
  '/covers/the-fractured-city/ash.webp': '/og/the-fractured-city.png',
  '/og/author.png': '/og/author.png',
  '/og/professional.png': '/og/professional.png',
  '/og/chasing-clarity.png': '/og/chasing-clarity.png',
  '/og/site.png': '/og/site.png',
};

/**
 * Prefer a 1200×630 PNG card when one exists for the page image.
 * @param {string|undefined} image
 * @return {string}
 */
function shareImage(image) {
  if (!image) {
    return '/og/site.png';
  }
  return ogImages[image] || image;
}

/**
 * Shared title, description, canonical, and social tags for one path.
 * @param {{title: string, description: string, path: string, image?: string, canonical?: string, type?: string}} page
 * @return {import('next').Metadata}
 */
function pageMeta({title, description, path, image, canonical, type}) {
  const picture = shareImage(image);
  const large = picture.startsWith('/og/');
  return {
    title,
    description,
    alternates: {canonical: canonical || path},
    openGraph: {
      title,
      description,
      url: canonical || path,
      siteName: 'Aron Roberts',
      type: type || 'website',
      locale: 'en_US',
      images: [{
        url: picture,
        alt: title,
        width: large ? 1200 : undefined,
        height: large ? 630 : undefined,
        type: large ? 'image/png' : undefined,
      }],
    },
    twitter: {
      card: large || image ? 'summary_large_image' : 'summary',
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

const bookFormats = {
  Ebook: 'https://schema.org/EBook',
  Paperback: 'https://schema.org/Paperback',
  Audiobook: 'https://schema.org/AudiobookFormat',
};

/**
 * @param {{format: string, price?: string, isbn?: string}} edition
 * @param {{status: string, ubl?: string|null}} book
 * @return {object}
 */
function editionJsonLd(edition, book) {
  const data = {
    '@type': 'Book',
    bookFormat: bookFormats[edition.format],
    isbn: edition.isbn,
  };
  if (book.ubl && edition.price) {
    data.offers = {
      '@type': 'Offer',
      url: book.ubl,
      priceCurrency: 'USD',
      price: edition.price,
      availability: book.status === 'Preorder'
        ? 'https://schema.org/PreOrder'
        : 'https://schema.org/InStock',
    };
  }
  return data;
}

/**
 * schema.org Book for a catalog entry. Unpublished books omit datePublished.
 * @param {{title: string, cover?: string, kind?: string, slug: string}} work
 * @param {{slug: string, editions?: {format: string, isbn?: string, price?: string}[], description: string, status: string, when?: string, ubl?: string|null, blurb?: string, cover?: string, longDescription?: string[]}} book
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
    description: (book.longDescription && book.longDescription[0]) || book.blurb || book.description,
    image: book.cover || work.cover ? siteUrl + (book.cover || work.cover) : undefined,
    inLanguage: 'en',
    genre: work.kind === 'Trilogy' ? undefined : work.kind,
    isbn: listedIsbn(book),
    isPartOf: {
      '@type': 'BookSeries',
      name: work.title,
      url: siteUrl + '/author/' + work.slug,
    },
  };
  if (book.editions && book.editions.length > 0) {
    data.workExample = book.editions.map((edition) => editionJsonLd(edition, book));
  }
  if (book.ubl) {
    const ebook = (book.editions || []).find((edition) => edition.format === 'Ebook' && edition.price);
    data.offers = {
      '@type': 'Offer',
      url: book.ubl,
      priceCurrency: ebook ? 'USD' : undefined,
      price: ebook ? ebook.price : undefined,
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
    description: work.summary || work.subtitle,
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
      isbn: listedIsbn(book),
    })),
  };
}

/**
 * Catalog listing for the author homepage.
 * @param {{title: string, slug: string, summary?: string}[]} works
 * @return {object}
 */
function catalogJsonLd(works) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Books by Aron Roberts',
    url: siteUrl + '/author',
    description: 'Books by Aron Roberts: The Cities of Stone saga, False Continuity, and Chasing Clarity.',
    isPartOf: {'@type': 'WebSite', url: siteUrl},
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: works.map((work, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: siteUrl + '/author/' + work.slug,
        name: work.title,
      })),
    },
  };
}

/**
 * Character list for one book.
 * @param {{title: string, slug: string}} book
 * @param {{name: string, slug: string, role?: string, bio?: string, image?: string}[]} characters
 * @return {object}
 */
function charactersJsonLd(book, characters) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Meet the Characters — ' + book.title,
    url: siteUrl + '/author/' + book.slug + '/characters',
    itemListElement: characters.map((character, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: character.name,
      url: siteUrl + '/author/' + book.slug + '/characters#' + character.slug,
      description: character.bio || character.role,
      image: character.image ? siteUrl + character.image : undefined,
    })),
  };
}

/**
 * Professional profile page.
 * @return {object}
 */
function profileJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'IT Applications Leader · Aron Roberts',
    url: siteUrl + '/professional',
    mainEntity: {
      '@type': 'Person',
      name: 'Aron Roberts',
      jobTitle: 'Information Technology Application Manager',
      url: siteUrl + '/professional',
      sameAs,
    },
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
  description: 'IT applications leader and fiction author of The Fractured City.',
  url: siteUrl,
  image: siteUrl + '/brand/mark.webp',
  worksFor: {
    '@type': 'Organization',
    name: 'Vytalogy Wellness',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'California State University, Long Beach',
  },
  knowsAbout: [
    'Enterprise resource planning',
    'SAP ECC',
    'Infor M3',
    'Microsoft Fabric',
    'Fiction',
    'The Cities of Stone saga',
  ],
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
  publisher: {
    '@type': 'Person',
    name: 'Aron Roberts',
    url: siteUrl,
  },
  inLanguage: 'en',
};

export {
  siteUrl,
  sameAs,
  pageMeta,
  bookJsonLd,
  seriesJsonLd,
  catalogJsonLd,
  charactersJsonLd,
  profileJsonLd,
  breadcrumbJsonLd,
  personJsonLd,
  websiteJsonLd,
};
