import Portfolio from '../../components/Portfolio';
import JsonLd from '../../components/JsonLd';
import {profileJsonLd} from '../../lib/site';

/**
 * Technical portfolio, the previous homepage.
 * @return {import('react').ReactElement}
 */
export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={profileJsonLd()} />
      <Portfolio />
    </>
  );
}
