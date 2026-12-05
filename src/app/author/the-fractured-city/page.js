import BookPage from '../../../components/author/BookPage';

export const metadata = {
  title: 'The Fractured City · Aron Roberts',
  description: 'The Fractured City, book one of the Cities of Stone saga, by Aron Roberts.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function FracturedCityPage() {
  return <BookPage slug='the-fractured-city' />;
}
