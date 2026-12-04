const essays = [
  {
    slug: 'early-life',
    title: 'Early Life',
    place: 'Whittier',
    paragraphs: [
      'Aron Roberts grew up in the quaint community of Whittier, a small town in the Los Angeles area. He was the younger of 2 brothers and grew up in the same home that his father had. His father was a hard working American whose family had been in the country since the colonies. His mother was a peruvian who had found love abroad and moved to the United States to start a family.',
      'Aron Roberts had a well rounded education in his youth, attending a private Lutheran school until highschool. Aron Roberts was first exposed to public education for highschool and attended the local highschool that his brother was also going to. Here Aron struggled adjusting and often found himself alone or bullied. While early on, highschool proved to be an especially difficult, Aron learned alot about himself and others during this time. He eventually settled into a small group of friends and met the woman that he would one day get to call his wife.',
    ],
  },
  {
    slug: 'college-years',
    title: 'College Years',
    place: 'Long Beach',
    paragraphs: [
      'During Aron\'s collegiate years he thrived. These are the years that would forever define who Aron Roberts became. Aron attended California State University Long Beach and eventually graduated with his B.S. in computer science. It was not his acedemic accolades that he would define his life by though. During this time Aron Roberts Co-Founded WMPQ Gaming, a positive community for online gaming. WMPQ Gaming would eventually lead to life long friendships and long lasting satisfaction.',
      'In order to support his hobbies Aron Roberts worked through most of college. Aron was a Physical Education Instructor, a coach, a referee , a caterer, and technology consultant. These experiences allowed him to see many different industries and business as well as develop a strong work ethic.',
    ],
  },
  {
    slug: 'adulthood',
    title: 'Adulthood and Beyond',
    place: 'After school',
    paragraphs: [
      'Shortly after graduating college Aron Married his highschool sweetheart and then left his long-term job as an IT manager at a refrigeration company.',
      'Aron Roberts has been part of many successful and failed business. He has grown to learn what makes a business strong and what struggles can lead to failure. Aron Roberts is currently President of Robotros Technologies, Chairman of WMPQ Gaming, A board member for Acclaimed Pest Control, and Data Analyst at Jarrow Formulas. Where Aron\'s journey will go from here is still a mystery, but he is well equiped for whatever challenges life still has in store.',
    ],
  },
];

/**
 * @param {string} slug
 * @return {{essay: object, previous: object|null, next: object|null}|null}
 */
function essayBySlug(slug) {
  const index = essays.findIndex((essay) => essay.slug === slug);
  if (index === -1) {
    return null;
  }
  return {
    essay: essays[index],
    previous: index > 0 ? essays[index - 1] : null,
    next: index < essays.length - 1 ? essays[index + 1] : null,
  };
}

export {essays, essayBySlug};
