import Bio from '../../../components/Bio';
import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Bio · Aron Roberts',
  description: 'Aron Roberts is an IT applications manager and fiction author. He grew up in Whittier, California.',
  path: '/professional/Bio',
});

/**
 * Portfolio bio route.
 * @return {import('react').ReactElement}
 */
export default function BioPage() {
  return <Bio />;
}
