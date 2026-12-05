import BookPage from '../../../components/author/BookPage';

export const metadata = {
  title: 'The Unbroken Keep · Aron Roberts',
  description: 'The Unbroken Keep, book two of the Cities of Stone saga, by Aron Roberts.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function UnbrokenKeepPage() {
  return <BookPage slug='the-unbroken-keep' />;
}
