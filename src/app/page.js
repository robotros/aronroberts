import Link from 'next/link';
import './gate.css';

/**
 * Front door with the technical portfolio and the author site.
 * @return {import('react').ReactElement}
 */
export default function GatePage() {
  return (
    <main className='gate'>
      <div className='gate-bar'>
        <span>Aron Roberts</span>
        <span>Two ways in</span>
      </div>
      <div className='gate-grid'>
        <Link href='/portfolio' className='gate-card gate-tech'>
          <img className='gate-tech-photo' src='/img/banner.jpg' alt='' />
          <div className='gate-card-copy'>
            <p className='gate-index'>01</p>
            <h2>Technical portfolio</h2>
            <p>Projects, credentials, and the engineering work.</p>
            <span className='gate-enter'>Enter the portfolio</span>
          </div>
        </Link>
        <Link href='/author' className='gate-card gate-author'>
          <blockquote className='gate-quote'>
            In a world without sun or stars, water belongs to the cities.
          </blockquote>
          <div className='gate-card-copy'>
            <p className='gate-index'>02</p>
            <h2>Author page</h2>
            <p>The Cities of Stone saga, the Freedom Day Trilogy, and Chasing Clarity.</p>
            <span className='gate-enter'>See the books</span>
          </div>
        </Link>
      </div>
    </main>
  );
}
