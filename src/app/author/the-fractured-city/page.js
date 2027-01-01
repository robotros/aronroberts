import BookPage from '../../../components/author/BookPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'The Fractured City · Aron Roberts',
  description: 'The Fractured City by Aron Roberts, book one of the Cities of Stone saga. Published December 21, 2025. In a world without sun or stars, water belongs to the cities, and so do the people who can find it.',
  path: '/author/the-fractured-city',
  image: '/covers/the-fractured-city.webp',
  type: 'book',
});

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityPage() {
  return <BookPage slug='the-fractured-city' />;
}
