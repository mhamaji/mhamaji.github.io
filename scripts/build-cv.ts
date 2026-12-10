// Builds the one-page CV (PDF) in English and Portuguese with RenderCV
// (https://rendercv.com), theme "engineeringresumes": a single-column layout
// that applicant tracking systems read cleanly.
//
//   node scripts/build-cv.ts [--out <dir>] [--phone "+55 ..."] [--objective "..."]
//
// Names, dates, contact details and education come from src/data/profile.ts;
// the condensed text (summary, highlights, skills) from scripts/cv-one-page.ts.
// --objective adds an "Objective"/"Objetivo" line for a specific application.
//
// The phone number is passed on the command line so it never lands in this
// public repository. Needs RenderCV: pip install -r requirements.txt
// (uses .venv/bin/rendercv when present, or set RENDERCV to its path).

import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { cvBaseName, getProfile, type Locale } from '../src/data/profile.ts';
import { onePage } from './cv-one-page.ts';

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 ? args[i + 1] : undefined;
};
const outDir = resolve(arg('out') ?? 'cv');
const phone = arg('phone');
const objective = arg('objective');

const rendercv = process.env.RENDERCV ?? (existsSync('.venv/bin/rendercv') ? resolve('.venv/bin/rendercv') : 'rendercv');

const labels: Record<Locale, Record<'objective' | 'summary' | 'experience' | 'skills' | 'education' | 'languages', string>> = {
  en: { objective: 'Objective', summary: 'Summary', experience: 'Experience', skills: 'Skills', education: 'Education', languages: 'Languages' },
  pt: { objective: 'Objetivo', summary: 'Resumo', experience: 'Experiência', skills: 'Habilidades', education: 'Formação', languages: 'Idiomas' },
};

// RenderCV's Portuguese defaults, adjusted to Brazilian usage (lowercase months, "atual").
const ptLocale = {
  language: 'portuguese',
  present: 'atual',
  month_names: ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'],
  month_abbreviations: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
};

const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '');
// RenderCV reads Markdown, so keep literal characters literal.
const md = (s: string) => stripHtml(s).replace(/([*_`[\]#])/g, '\\$1');

// Education shows years only ("2019", "2011 – 2012"), as on the site.
const period = (years: string) => ({ date: /^\d{4}$/.test(years) ? Number(years) : years });

function input(locale: Locale, outputFolder: string) {
  const p = getProfile(locale);
  const c = onePage[locale];
  const l = labels[locale];
  const sections: Record<string, unknown[]> = {};
  if (objective) sections[l.objective] = [md(objective)];
  sections[l.summary] = c.about.map(md);
  sections[l.experience] = p.experience.map((j, i) => ({
    company: md(j.company),
    position: md(j.title),
    location: md(j.location),
    start_date: j.start,
    end_date: j.end ?? 'present',
    highlights: (c.highlights[i] ?? j.highlights).map(md),
  }));
  // Languages go on the last line of Skills, which keeps the page to one.
  sections[l.skills] = [
    ...c.skills.map((g) => ({ label: md(g.name), details: g.items.map(md).join(', ') })),
    { label: l.languages, details: p.languages.map(md).join(', ') },
  ];
  sections[l.education] = p.education.map((e) => ({ institution: md(e.school), area: md(e.name), ...period(e.years) }));

  return {
    cv: {
      name: p.name,
      headline: `${p.role} · ${(c.skills[0]?.items ?? []).slice(0, 3).join(', ')}`,
      location: p.location,
      email: p.email,
      ...(phone ? { phone } : {}),
      website: `https://mhamaji.github.io${p.path}`,
      social_networks: [
        { network: 'LinkedIn', username: p.links.linkedin.replace(/\/$/, '').split('/').pop() },
        { network: 'GitHub', username: p.links.github.replace(/\/$/, '').split('/').pop() },
      ],
      sections,
    },
    design: {
      theme: 'engineeringresumes',
      page: {
        size: 'a4',
        top_margin: '1cm',
        bottom_margin: '1cm',
        left_margin: '1.5cm',
        right_margin: '1.5cm',
        show_footer: false,
        show_top_note: false,
      },
      typography: { font_size: { body: '9pt' }, alignment: 'left' },
      header: { connections: { phone_number_format: 'international' }, space_below_name: '0.5cm', space_below_headline: '0.5cm', space_below_connections: '0.5cm' },
      section_titles: { space_above: '0.4cm', space_below: '0.2cm' },
      sections: { space_between_regular_entries: '0.3cm' },
    },
    locale: locale === 'en' ? { language: 'english' } : ptLocale,
    settings: {
      render_command: {
        output_folder: outputFolder,
        dont_generate_markdown: true,
        dont_generate_html: true,
        dont_generate_png: true,
      },
    },
  };
}

mkdirSync(outDir, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'cv-'));
try {
  for (const locale of ['en', 'pt'] as const) {
    const folder = join(work, locale);
    const yaml = join(work, `${locale}.yaml`);
    // JSON is valid YAML.
    writeFileSync(yaml, JSON.stringify(input(locale, folder), null, 2));
    execFileSync(rendercv, ['render', yaml], { stdio: ['ignore', 'ignore', 'inherit'] });
    const pdf = readdirSync(folder).find((f) => f.endsWith('.pdf'));
    if (!pdf) throw new Error(`RenderCV produced no PDF for ${locale}`);
    const target = join(outDir, `${cvBaseName(locale)}.pdf`);
    copyFileSync(join(folder, pdf), target);
    console.log(target);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
