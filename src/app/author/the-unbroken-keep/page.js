import BookPage from '../../../components/author/BookPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'The Unbroken Keep · Aron Roberts',
  description: 'The Unbroken Keep by Aron Roberts, book two of the Cities of Stone saga. Preorder for June 1, 2027. After Onyx falls, refugees reach Granite Keep, where children are tested at the gate and taken beneath the stone.',
  path: '/author/the-unbroken-keep',
  image: '/covers/the-unbroken-keep.webp',
  type: 'book',
});

/**
 * @return {import('react').ReactElement}
 */
export default function UnbrokenKeepPage() {
  return <BookPage slug='the-unbroken-keep' />;
}
