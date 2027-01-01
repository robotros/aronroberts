import {bio} from '../content/bio';
import {works} from '../content/books';
import {adoption, credentials, focus, profile, programs, roles} from '../content/leadership';
import {siteUrl} from './site';

/**
 * Absolute URL for a site path.
 * @param {string} path
 * @return {string}
 */
function abs(path) {
  return siteUrl + path;
}

/**
 * Markdown link used in llms.txt file lists.
 * @param {string} title
 * @param {string} path
 * @param {string} note
 * @return {string}
 */
function item(title, path, note) {
  return '- [' + title + '](' + abs('/md' + (path === '/' ? '' : path)) + '): ' + note;
}

/**
 * Short llms.txt index for agents.
 * @return {string}
 */
function llmsIndex() {
  const lines = [
    '# Aron Roberts',
    '',
    '> Aron Roberts is an IT applications leader at Vytalogy Wellness and the author of The Fractured City, book one of the Cities of Stone saga.',
    '',
    'Base URL: ' + siteUrl + '/',
    '',
    'This file is a curated map of the public site. Prefer the markdown pages linked below. The HTML pages remain the canonical human versions.',
    '',
    'Canonical site: ' + siteUrl,
    'Author catalog: ' + abs('/author'),
    'Professional profile: ' + abs('/professional'),
    'Full catalog notes: ' + abs('/llms-full.txt'),
    '',
    '## Primary pages',
    '',
    item('Home', '/', 'Front door for the professional profile and the author catalog.'),
    item('Author catalog', '/author', 'Series and books by Aron Roberts.'),
    item('Author bio', '/author/bio', 'Biography of Aron Roberts as a fiction author.'),
    item('Professional profile', '/professional', 'IT applications leadership, ERP programs, and systems and AI adoption.'),
    item('Professional bio', '/professional/Bio', 'Same biography as the author bio. Canonical URL is /author/bio.'),
    item('Credentials', '/professional/Credentials', 'Education and certificates.'),
    '',
    '## Books',
    '',
  ];

  works.forEach((work) => {
    lines.push(item(work.title, '/author/' + work.slug, work.summary || work.subtitle || work.kind));
    work.books.forEach((book) => {
      const bits = [book.label, book.status, book.when].filter(Boolean);
      lines.push(item(book.title, '/author/' + book.slug, bits.join(' · ') + '. ' + (book.blurb || book.description)));
      if (book.characters && book.characters.length > 0) {
        lines.push(item(book.title + ' characters', '/author/' + book.slug + '/characters', 'Cast notes for ' + book.title + '.'));
      }
    });
  });

  lines.push('');
  lines.push('## Optional');
  lines.push('');
  lines.push('- [Sitemap](' + abs('/sitemap.xml') + '): Full list of indexable HTML pages.');
  lines.push('- [Full notes](' + abs('/llms-full.txt') + '): Longer factual notes for the same pages.');
  lines.push('- [LinkedIn](' + profile.linkedin + '): Professional profile.');
  lines.push('- [GitHub](' + profile.github + '): Code and site repository owner.');
  lines.push('');
  return lines.join('\n');
}

/**
 * Longer factual notes for agents that want more than the index.
 * @return {string}
 */
function llmsFull() {
  const lines = [
    '# Aron Roberts — full notes',
    '',
    '> Factual notes drawn from the public pages on ' + siteUrl + '. Do not invent publication dates, prices, or ISBNs beyond this file and the linked pages.',
    '',
    '## Identity',
    '',
    '- Name: Aron Roberts',
    '- Role: ' + profile.title + ' at ' + profile.company,
    '- Place: ' + profile.place,
    '- Also: fiction author',
    '- LinkedIn: ' + profile.linkedin,
    '- GitHub: ' + profile.github,
    '',
    '## Biography',
    '',
  ];
  bio.forEach((paragraph) => {
    lines.push(paragraph);
    lines.push('');
  });

  lines.push('## Professional focus');
  lines.push('');
  focus.forEach((entry) => {
    lines.push('- ' + entry.title + ': ' + entry.text);
  });
  lines.push('');
  lines.push('## Systems and AI adoption');
  lines.push('');
  adoption.forEach((entry) => {
    lines.push('- ' + entry.title + ': ' + entry.text);
  });
  lines.push('');
  lines.push('## ERP programs');
  lines.push('');
  programs.forEach((entry) => {
    lines.push('- ' + entry.years + ': ' + entry.title + '. ' + entry.text);
  });
  lines.push('');
  lines.push('## Leadership path');
  lines.push('');
  roles.forEach((entry) => {
    lines.push('- ' + entry.years + ': ' + entry.title + ', ' + entry.org + '. ' + entry.text);
  });
  lines.push('');
  lines.push('## Credentials');
  lines.push('');
  credentials.education.concat(credentials.certificates).forEach((entry) => {
    lines.push('- ' + entry.title + ', ' + entry.org);
  });
  lines.push('');
  lines.push('## Books');
  lines.push('');

  works.forEach((work) => {
    lines.push('### ' + work.title);
    lines.push('');
    lines.push('- URL: ' + abs('/author/' + work.slug));
    lines.push('- Kind: ' + work.kind);
    if (work.summary) {
      lines.push('- Summary: ' + work.summary);
    }
    if (work.subtitle) {
      lines.push('- Subtitle: ' + work.subtitle);
    }
    if (work.arc) {
      lines.push('- ARC team: ' + work.arc);
    }
    lines.push('');
    work.books.forEach((book) => {
      lines.push('#### ' + book.title);
      lines.push('');
      lines.push('- URL: ' + abs('/author/' + book.slug));
      lines.push('- Series: ' + work.title);
      if (book.label) {
        lines.push('- Label: ' + book.label);
      }
      if (book.status) {
        lines.push('- Status: ' + book.status);
      }
      if (book.when) {
        lines.push('- Date: ' + book.when);
      }
      if (book.ubl) {
        lines.push('- Store link: ' + book.ubl);
      }
      (book.editions || []).forEach((edition) => {
        lines.push('- ' + edition.format + (edition.price ? ' $' + edition.price : '') + (edition.isbn ? ' ISBN ' + edition.isbn : ''));
      });
      lines.push('');
      (book.longDescription || [book.description]).forEach((paragraph) => {
        lines.push(paragraph);
        lines.push('');
      });
      if (book.characters && book.characters.length > 0) {
        lines.push('Characters:');
        book.characters.forEach((character) => {
          lines.push('- ' + character.name + (character.role ? ' (' + character.role + ')' : '') + (character.bio ? ': ' + character.bio : ''));
        });
        lines.push('');
      }
    });
  });

  return lines.join('\n');
}

/**
 * Markdown version of one public HTML path.
 * @param {string} path Path such as /author/the-fractured-city
 * @return {string|null}
 */
function markdownFor(path) {
  if (path === '/' || path === '') {
    return [
      '# Aron Roberts',
      '',
      'Aron Roberts is an IT applications leader at Vytalogy Wellness and the author of The Fractured City.',
      '',
      '- [Professional](' + abs('/professional') + ')',
      '- [Author](' + abs('/author') + ')',
      '',
    ].join('\n');
  }
  if (path === '/author') {
    const lines = ['# Books by Aron Roberts', '', 'Aron Roberts is a technologist, storyteller, and lifelong reader. The Cities of Stone saga is underway.', ''];
    works.forEach((work) => {
      lines.push('## ' + work.title);
      lines.push('');
      if (work.summary) {
        lines.push(work.summary);
        lines.push('');
      }
      lines.push(abs('/author/' + work.slug));
      lines.push('');
    });
    return lines.join('\n');
  }
  if (path === '/author/bio' || path === '/professional/Bio') {
    return ['# Aron Roberts', '', bio.join('\n\n'), ''].join('\n');
  }
  if (path === '/professional') {
    const lines = [
      '# ' + profile.name,
      '',
      profile.role,
      '',
      profile.title,
      '',
      profile.summary,
      '',
      '## Focus',
      '',
    ];
    focus.forEach((entry) => {
      lines.push('### ' + entry.title);
      lines.push('');
      lines.push(entry.text);
      lines.push('');
    });
    lines.push('## Systems and AI adoption');
    lines.push('');
    adoption.forEach((entry) => {
      lines.push('### ' + entry.title);
      lines.push('');
      lines.push(entry.text);
      lines.push('');
    });
    return lines.join('\n');
  }
  if (path === '/professional/Credentials') {
    const lines = ['# Education and certificates', ''];
    credentials.education.concat(credentials.certificates).forEach((entry) => {
      lines.push('- ' + entry.title + ', ' + entry.org);
    });
    lines.push('');
    return lines.join('\n');
  }

  for (const work of works) {
    if (path === '/author/' + work.slug) {
      const lines = ['# ' + work.title, ''];
      if (work.subtitle) {
        lines.push(work.subtitle);
        lines.push('');
      }
      if (work.summary) {
        lines.push(work.summary);
        lines.push('');
      }
      work.books.forEach((book) => {
        lines.push('## ' + book.title);
        lines.push('');
        lines.push(book.blurb || book.description);
        lines.push('');
        lines.push(abs('/author/' + book.slug));
        lines.push('');
      });
      return lines.join('\n');
    }
    for (const book of work.books) {
      if (path === '/author/' + book.slug) {
        const lines = ['# ' + book.title, '', work.title, ''];
        (book.longDescription || [book.description]).forEach((paragraph) => {
          lines.push(paragraph);
          lines.push('');
        });
        (book.editions || []).forEach((edition) => {
          lines.push('- ' + edition.format + (edition.price ? ' $' + edition.price : '') + (edition.isbn ? ' · ISBN ' + edition.isbn : ''));
        });
        if (book.ubl) {
          lines.push('');
          lines.push('Store: ' + book.ubl);
        }
        lines.push('');
        return lines.join('\n');
      }
      if (path === '/author/' + book.slug + '/characters' && book.characters) {
        const lines = ['# Meet the Characters', '', book.title, ''];
        book.characters.forEach((character) => {
          lines.push('## ' + character.name);
          lines.push('');
          if (character.role) {
            lines.push(character.role);
            lines.push('');
          }
          if (character.bio) {
            lines.push(character.bio);
            lines.push('');
          }
        });
        return lines.join('\n');
      }
    }
  }
  return null;
}

export {llmsIndex, llmsFull, markdownFor};
