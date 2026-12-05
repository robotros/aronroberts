import BookPage from '../../../components/author/BookPage';

export const metadata = {
  title: 'Deception Day · Aron Roberts',
  description: 'Deception Day, book one of False Continuity, by Aron Roberts.',
};

/**
 * @return {import('react').ReactElement}
 */
export default function DeceptionDayPage() {
  return <BookPage slug='deception-day' />;
}
