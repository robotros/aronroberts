const works = [
  {
    slug: 'cities-of-stone',
    title: 'The Cities of Stone Saga',
    shortTitle: 'Cities of Stone',
    kind: 'Epic fantasy',
    status: 'Book 1 published',
    jacket: 'jacket-stone',
    cover: '/covers/cities-of-stone.webp',
    arc: 'https://booksprout.co/reviewer/team/81270/cities-of-stone-arc',
    summary: 'A world without sun or stars, where water belongs to the cities and so do the people who can find it.',
    books: [
      {
        slug: 'the-fractured-city',
        title: 'The Fractured City',
        label: 'Book 1',
        status: 'Published',
        when: 'December 21, 2025',
        description: 'In a world without sun or stars, water belongs to the cities, and so do the people who can find it. When a hunted dreamer follows a trail of ancient stone, a soldier and a scavenger are drawn into a struggle over the truth beneath the walls.',
        ubl: 'https://books2read.com/u/bzOQN2',
        characters: [
          {
            slug: 'ash',
            name: 'Ash',
            bio: 'Ash has learned to stay unnoticed in a city that hunts people marked by their dreams. An onyx plate he has carried since childhood, and visions of a ruined white city, make that harder.',
          },
          {
            slug: 'edda',
            name: 'Edda',
            bio: 'Edda is a soldier of the Order, sent after a missing marked person. She was shaped by the same Order that destroyed her childhood.',
          },
          {
            slug: 'ren',
            name: 'Ren',
            bio: 'Ren has made a living in the wasteland by taking no side. Neutrality has a price when patrols turn on the people around him.',
          },
        ],
      },
      {
        slug: 'the-unbroken-keep',
        title: 'The Unbroken Keep',
        label: 'Book 2',
        status: 'Preorder',
        when: 'June 1, 2027',
        description: 'After Onyx falls, refugees reach Granite Keep, where children are tested at the gate and taken beneath the stone. Ash enters to find a boy from his recurring visions. Edda knows the fortress. Ren knows how its gates can be bought. Their rescue may cost an entire city its water.',
        ubl: 'https://books2read.com/u/5O2k56',
        characters: [
          {
            slug: 'ash',
            name: 'Ash',
            bio: 'After Onyx falls, Ash goes into Granite Keep looking for a boy from his visions. The gate tests the children who reach it and takes some of them beneath the stone.',
          },
          {
            slug: 'edda',
            name: 'Edda',
            bio: 'Edda knows the fortress. Getting anyone out is not the same as knowing how the keep is held.',
          },
          {
            slug: 'ren',
            name: 'Ren',
            bio: 'Ren knows how the gates of Granite Keep can be bought. The rescue in front of him may cost a city its water.',
          },
        ],
      },
    ],
  },
  {
    slug: 'false-continuity',
    title: 'False Continuity',
    shortTitle: 'False Continuity',
    kind: 'Trilogy',
    status: 'To be published',
    jacket: 'jacket-continuity',
    cover: '/covers/false-continuity.webp',
    summary: 'A trilogy still ahead of publication. Book 1 is Deception Day.',
    books: [
      {
        slug: 'deception-day',
        title: 'Deception Day',
        label: 'Book 1',
        status: 'To be published',
        description: 'Book 1 of False Continuity.',
        ubl: null,
        characters: [
          {
            slug: 'jessica-foster',
            name: 'Jessica Foster',
            role: 'Airport traveler',
            image: '/covers/deception-day/jessica-foster.webp',
          },
          {
            slug: 'samantha-shah',
            name: 'Samantha Shah',
            role: 'Finance professional',
            image: '/covers/deception-day/samantha-shah.webp',
          },
          {
            slug: 'matthew-reid',
            name: 'Matthew Reid',
            role: 'Defense officer',
            image: '/covers/deception-day/matthew-reid.webp',
          },
          {
            slug: 'christopher-walsh',
            name: 'Christopher Walsh',
            role: 'Government insider',
            image: '/covers/deception-day/christopher-walsh.webp',
          },
          {
            slug: 'hannah-lin',
            name: 'Hannah Lin',
            role: 'Teacher',
            image: '/covers/deception-day/hannah-lin.webp',
          },
          {
            slug: 'thomas-clarke',
            name: 'Thomas Clarke',
            role: 'Infrastructure worker',
            image: '/covers/deception-day/thomas-clarke.webp',
          },
          {
            slug: 'ava-moreau',
            name: 'Ava Moreau',
            role: 'Student',
            image: '/covers/deception-day/ava-moreau.webp',
          },
        ],
      },
    ],
  },
  {
    slug: 'chasing-clarity',
    title: 'Chasing Clarity',
    shortTitle: 'Chasing Clarity',
    subtitle: 'A Memoir of a clouded mind',
    kind: 'Memoir',
    status: 'To be published',
    jacket: 'jacket-clarity',
    summary: 'A memoir still to be published.',
    books: [],
  },
];

/**
 * @param {string} slug
 * @return {{work: object, previous: object|null, next: object|null}|null}
 */
function workBySlug(slug) {
  const index = works.findIndex((work) => work.slug === slug);
  if (index === -1) {
    return null;
  }
  return {
    work: works[index],
    previous: index > 0 ? works[index - 1] : null,
    next: index < works.length - 1 ? works[index + 1] : null,
  };
}

/**
 * @param {string} slug
 * @return {{work: object, book: object}|null}
 */
function bookBySlug(slug) {
  for (const work of works) {
    const book = work.books.find((item) => item.slug === slug);
    if (book) {
      return {work, book};
    }
  }
  return null;
}

export {works, workBySlug, bookBySlug};
