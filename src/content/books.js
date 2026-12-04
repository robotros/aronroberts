const smashwords = {
  fracturedCity: 'https://www.smashwords.com/books/view/1696735',
  unbrokenKeep: 'https://www.smashwords.com/books/view/2155734',
  series: 'https://www.smashwords.com/books/byseries/124953',
};

const works = [
  {
    slug: 'cities-of-stone',
    title: 'The Cities of Stone Saga',
    shortTitle: 'Cities of Stone',
    kind: 'Epic fantasy',
    status: 'Book 1 published',
    jacket: 'jacket-stone',
    summary: 'A world without sun or stars, where water belongs to the cities and so do the people who can find it.',
    books: [
      {
        title: 'The Fractured City',
        label: 'Book 1',
        status: 'Published',
        when: 'December 21, 2025',
        description: 'In a world without sun or stars, water belongs to the cities, and so do the people who can find it. When a hunted dreamer follows a trail of ancient stone, a soldier and a scavenger are drawn into a struggle over the truth beneath the walls.',
        href: smashwords.fracturedCity,
        linkLabel: 'Read on Smashwords',
      },
      {
        title: 'The Unbroken Keep',
        label: 'Book 2',
        status: 'Preorder',
        when: 'June 1, 2027',
        description: 'After Onyx falls, refugees reach Granite Keep, where children are tested at the gate and taken beneath the stone. Ash enters to find a boy from his recurring visions. Edda knows the fortress. Ren knows how its gates can be bought. Their rescue may cost an entire city its water.',
        href: smashwords.unbrokenKeep,
        linkLabel: 'Preorder on Smashwords',
      },
    ],
  },
  {
    slug: 'freedom-day',
    title: 'Freedom Day Trilogy',
    shortTitle: 'Freedom Day',
    kind: 'Trilogy',
    status: 'To be published',
    jacket: 'jacket-freedom',
    summary: 'A trilogy still ahead of publication. The books will be listed here as they are announced.',
    books: [],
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

export {works, workBySlug, smashwords};
