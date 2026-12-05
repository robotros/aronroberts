/**
 * Series cover, or the plain jacket when no cover is published.
 * @param {{work: {title: string, kind: string, shortTitle: string, jacket: string, cover?: string}, named?: boolean}} props
 * @return {import('react').ReactElement}
 */
export default function Cover({work, named}) {
  if (work.cover) {
    return (
      <img
        className='cover'
        src={work.cover}
        alt={named ? work.title + ' cover' : ''}
      />
    );
  }
  return (
    <span className={'jacket ' + work.jacket} aria-hidden='true'>
      <span>{work.kind}</span>
      <strong>{work.shortTitle}</strong>
    </span>
  );
}
