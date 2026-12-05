import BookPage from '../../../components/author/BookPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'The Unbroken Keep · Aron Roberts',
  description: 'The Unbroken Keep, book two of the Cities of Stone saga, by Aron Roberts. Preorder for June 1, 2027.',
  path: '/author/the-unbroken-keep',
  image: '/covers/the-unbroken-keep.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function UnbrokenKeepPage() {
  return <BookPage slug='the-unbroken-keep' />;
}
