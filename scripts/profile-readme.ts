// Fills the profile section of a GitHub profile README from src/data/profile.ts.
//
//   node scripts/profile-readme.ts path/to/README.md
//
// Only the text between the two markers below is replaced; the rest of the
// README is left untouched. If the markers are missing, the section is added
// at the top of the file.

import { readFileSync, writeFileSync } from 'node:fs';
import { getProfile, locales } from '../src/data/profile.ts';

const START = '<!-- profile:start -->';
const END = '<!-- profile:end -->';
const SITE = 'https://mhamaji.github.io';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/profile-readme.ts <README.md>');
  process.exit(1);
}

const p = getProfile('en');
const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '');
const current = p.experience[0];
const stack = (p.skills[0]?.items ?? []).map((i) => i.split(' · ')[0]);

const section = [
  START,
  `## ${p.name}`,
  '',
  `**${p.role}** · ${p.location}`,
  '',
  stripHtml(p.about[0] ?? ''),
  '',
  `| ${p.stats.map((s) => `**${s.value}**`).join(' | ')} |`,
  `| ${p.stats.map(() => ':---:').join(' | ')} |`,
  `| ${p.stats.map((s) => s.label).join(' | ')} |`,
  '',
  current ? `**Now:** ${current.title} ${current.joiner} ${current.company} (${current.period})  ` : '',
  `**Stack:** ${stack.join(' · ')}`,
  '',
  [
    `[Full profile](${SITE}${locales.en.path})`,
    `[Versão em português](${SITE}${locales.pt.path})`,
    `[LinkedIn](${p.links.linkedin})`,
    `[Email](mailto:${p.email})`,
  ].join(' · '),
  END,
]
  .filter((line, i, all) => !(line === '' && all[i - 1] === ''))
  .join('\n');

const before = readFileSync(file, 'utf8');
const start = before.indexOf(START);
const end = before.indexOf(END);

const after =
  start !== -1 && end > start
    ? before.slice(0, start) + section + before.slice(end + END.length)
    : `${section}\n\n${before}`;

if (after === before) {
  console.log('Profile README already up to date.');
} else {
  writeFileSync(file, after);
  console.log('Profile README section updated.');
}
