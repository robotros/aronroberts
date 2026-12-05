import WorkPage from '../../../components/author/WorkPage';

import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Chasing Clarity · Aron Roberts',
  description: 'Chasing Clarity: A Memoir of a clouded mind, still to be published.',
  path: '/author/chasing-clarity',
});

/**
 * @return {import('react').ReactElement}
 */
export default function ChasingClarityPage() {
  return <WorkPage slug='chasing-clarity' />;
}
