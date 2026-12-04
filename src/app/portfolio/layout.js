import Head from '../../components/Head';
import Foot from '../../components/Foot';

const nav = [
  {path: '/portfolio', label: 'Portfolio'},
  {path: '/portfolio/Bio', label: 'Bio'},
  {path: '/portfolio/Credentials', label: 'Credentials'},
  {path: '/author', label: 'Author'},
];

const social = [
  {url: 'https://www.linkedin.com/in/aronroberts'},
  {url: 'https://github.com/robotros'},
];

export const metadata = {
  title: 'Technical portfolio · Aron Roberts',
  description: 'Aron Roberts is a innovator in the technology space with over 10 years of experience in corperate Information Technology.',
};

/**
 * Existing portfolio chrome: navbar, footer, and Bootstrap behavior.
 * @param {{children: import('react').ReactNode}} props
 * @return {import('react').ReactElement}
 */
export default function PortfolioLayout({children}) {
  return (
    <div className='portfolio-site'>
      <Head Nav={nav} />
      <div className='center'>
        {children}
      </div>
      <Foot social={social} />
    </div>
  );
}
