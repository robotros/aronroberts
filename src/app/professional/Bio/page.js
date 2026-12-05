import Bio from '../../../components/Bio';
import {pageMeta} from '../../../lib/site';

export const metadata = pageMeta({
  title: 'Professional bio · Aron Roberts',
  description: 'Biography of Aron Roberts, Information Technology Application Manager at Vytalogy Wellness.',
  path: '/professional/Bio',
  canonical: '/author/bio',
});

/**
 * Portfolio bio route.
 * @return {import('react').ReactElement}
 */
export default function BioPage() {
  return <Bio />;
}
