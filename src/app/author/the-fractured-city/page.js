import BookPage from '../../../components/author/BookPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'The Fractured City · Aron Roberts',
  description: 'The Fractured City, book one of the Cities of Stone saga, by Aron Roberts. Published December 21, 2025.',
  path: '/author/the-fractured-city',
  image: '/covers/the-fractured-city.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityPage() {
  return <BookPage slug='the-fractured-city' />;
}
