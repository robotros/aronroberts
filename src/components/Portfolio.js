import Link from 'next/link';
import {profile, focus, adoption, programs, roles} from '../content/leadership';

/**
 * IT leadership portfolio drawn from the public LinkedIn record.
 * @return {import('react').ReactElement}
 */
export default function Portfolio() {
  return (
    <main className='profile'>
      <p className='profile-kicker'>{profile.company} · {profile.place}</p>
      <h1>{profile.name}</h1>
      <p className='profile-role'>{profile.role}</p>
      <p className='profile-title'>{profile.title}</p>
      <p className='profile-summary'>{profile.summary}</p>
      <p className='profile-actions'>
        <a href={profile.linkedin} rel='noopener noreferrer'>LinkedIn</a>
        <a href={profile.github} rel='noopener noreferrer'>GitHub</a>
      </p>

      <section className='profile-section' aria-labelledby='focus-heading'>
        <h2 id='focus-heading'>Focus</h2>
        <ul className='focus-list'>
          {focus.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className='profile-section' aria-labelledby='adoption-heading'>
        <h2 id='adoption-heading'>Systems &amp; AI adoption</h2>
        <ul className='focus-list'>
          {adoption.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className='profile-section' aria-labelledby='programs-heading'>
        <h2 id='programs-heading'>ERP programs</h2>
        <ol className='program-list'>
          {programs.map((item) => (
            <li key={item.title}>
              <p className='profile-kicker'>{item.years}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className='profile-section' aria-labelledby='roles-heading'>
        <h2 id='roles-heading'>Leadership path</h2>
        <ol className='role-list'>
          {roles.map((item) => (
            <li key={item.title + item.years}>
              <p className='profile-kicker'>{item.years}</p>
              <h3>{item.title}</h3>
              <p className='role-org'>{item.org}</p>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <p className='profile-more'>
          <Link href='/professional/Credentials'>Education and certificates</Link>
        </p>
      </section>
    </main>
  );
}
