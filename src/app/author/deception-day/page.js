import BookPage from '../../../components/author/BookPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Deception Day · Aron Roberts',
  description: 'Deception Day, book one of False Continuity by Aron Roberts, is still to be published.',
  path: '/author/deception-day',
  image: '/covers/false-continuity.webp',
});

/**
 * @return {import('react').ReactElement}
 */
export default function DeceptionDayPage() {
  return <BookPage slug='deception-day' />;
}
