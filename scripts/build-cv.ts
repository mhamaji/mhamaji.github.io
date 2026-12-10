// Builds a printable CV (PDF) in English and Portuguese from src/data/profile.ts.
//
//   node scripts/build-cv.ts [--out <dir>] [--phone "+55 ..."]
//                            [--style sidebar|classic] [--objective "..."] [--site]
//
// Always prints a one-page CV, using the condensed text in scripts/cv-one-page.ts.
// --style classic prints a single-column CV; the Portuguese one follows
// Brazilian conventions. --objective adds an "Objetivo"/"Objective" line.
// --site prints only the CV each language's page links (see siteCvStyle).
//
// The phone number is passed on the command line so it never lands in this
// public repository. PDFs are printed with headless Google Chrome.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cvBaseName, getProfile, siteCvStyle, type CvStyle, type Locale } from '../src/data/profile.ts';
import { onePage } from './cv-one-page.ts';

const args = process.argv.slice(2);
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i !== -1 ? args[i + 1] : undefined;
};
const outDir = resolve(arg('out') ?? 'cv');
const phone = arg('phone');
const style: CvStyle = arg('style') === 'classic' ? 'classic' : 'sidebar';
const site = args.includes('--site');
const objective = arg('objective');

const CHROME_PATHS = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  'google-chrome',
  'chromium',
];
const chrome = CHROME_PATHS.find((p) => !p.startsWith('/') || existsSync(p));
if (!chrome) throw new Error('Google Chrome not found');

const labels: Record<Locale, { summary: string; languages: string; website: string; file: string }> = {
  en: { summary: 'Summary', languages: 'Languages', website: 'Website', file: 'CV' },
  pt: { summary: 'Resumo', languages: 'Idiomas', website: 'Site', file: 'Curriculo' },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripHtml = (s: string) => s.replace(/<[^>]+>/g, '');
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

function content(locale: Locale) {
  const full = getProfile(locale);
  const c = onePage[locale];
  return {
    ...full,
    about: c.about,
    skills: c.skills,
    experience: full.experience.map((j, i) => ({ ...j, highlights: c.highlights[i] ?? j.highlights })),
  };
}

function render(locale: Locale): string {
  const p = content(locale);
  const l = labels[locale];
  const site = `https://mhamaji.github.io${p.path}`;
  const headlineStack = (p.skills[0]?.items ?? []).slice(0, 3).join(', ');

  const contact = [
    phone && `<li>${esc(phone)}</li>`,
    `<li><a href="mailto:${p.email}">${esc(p.email)}</a></li>`,
    `<li><a href="${p.links.linkedin}">${esc(bare(p.links.linkedin))}</a></li>`,
    `<li><a href="${p.links.github}">${esc(bare(p.links.github))}</a></li>`,
    `<li><a href="${site}">${esc(bare(site))}</a></li>`,
  ]
    .filter(Boolean)
    .join('');

  const skills = p.skills
    .map((g) => `<h4>${esc(g.name)}</h4><p>${g.items.map((i) => esc(i.replace(/ · (.+)$/, ' ($1)'))).join(' · ')}</p>`)
    .join('');

  const education = p.education
    .map((e) => `<li><strong>${esc(e.name)}</strong><br>${esc(e.school)} · ${esc(e.years)}</li>`)
    .join('');

  const jobs = p.experience
    .map(
      (j) => `
      <article class="job">
        <header>
          <h3>${esc(j.title)} <span>${esc(j.joiner)} ${esc(j.company)}</span></h3>
          <p class="meta">${esc(j.period)} · ${esc(j.location)}</p>
        </header>
        <ul>${j.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
      </article>`,
    )
    .join('');

  return `<!doctype html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<title>${esc(p.name)} · ${l.file}</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  html, body { margin: 0; }
  body {
    font-family: 'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif;
    font-size: 8.8pt; line-height: 1.4; color: #1f2329;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  a { color: inherit; text-decoration: none; }
  .rail { position: fixed; inset: 0 auto 0 0; width: 64mm; background: #263746; }
  .page { display: grid; grid-template-columns: 64mm 1fr; }
  aside { position: relative; color: #e6ebf0; padding: 12mm 6mm 10mm 8mm; }
  main { padding: 11mm 11mm 9mm 9mm; }
  aside h2 {
    font-size: 8pt; font-weight: 600; letter-spacing: .09em; text-transform: uppercase;
    color: #9fb3c4; margin: 0 0 2.5mm; padding-top: 4.5mm;
  }
  aside h2:first-child { padding-top: 0; }
  aside ul { list-style: none; padding: 0; margin: 0; }
  aside li { margin-bottom: 1.6mm; word-break: break-word; }
  aside h4 { font-size: 8.4pt; font-weight: 600; margin: 2.6mm 0 .6mm; color: #fff; }
  aside p { margin: 0; font-size: 8.2pt; color: #cfd8e0; }
  h1 { font-size: 21pt; font-weight: 700; letter-spacing: -.02em; margin: 0; line-height: 1.1; }
  .headline { font-size: 11pt; color: #2f5bd3; font-weight: 500; margin: 1.5mm 0 1mm; }
  .location { color: #6b7280; margin: 0; }
  main h2 {
    font-size: 8.4pt; font-weight: 600; letter-spacing: .09em; text-transform: uppercase;
    color: #6b7280; margin: 4.5mm 0 2mm; padding-bottom: 1.2mm; border-bottom: .6pt solid #e5e7eb;
  }
  main p { margin: 0 0 2mm; }
  .job { margin-bottom: 2.8mm; }
  .job h3 { font-size: 10.6pt; font-weight: 600; margin: 0; }
  .job h3 span { font-weight: 400; color: #4b5563; }
  .job .meta { font-size: 8.4pt; color: #6b7280; margin: .2mm 0 .8mm; }
  .job ul { margin: 0; padding-left: 4mm; }
  .job li { margin-bottom: .5mm; }
</style>
</head>
<body>
<div class="rail"></div>
<div class="page">
  <aside>
    <h2>${esc(p.ui.contact)}</h2>
    <ul>${contact}</ul>
    <h2>${l.languages}</h2>
    <ul>${p.languages.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <h2>${esc(p.ui.skills)}</h2>
    ${skills}
    <h2>${esc(p.ui.education)}</h2>
    <ul>${education}</ul>
  </aside>
  <main>
    <h1>${esc(p.name)}</h1>
    <p class="headline">${esc(p.role)} · ${esc(headlineStack)}</p>
    <p class="location">${esc(p.location)}</p>
    <h2>${l.summary}</h2>
    ${p.about.map((a) => `<p>${esc(stripHtml(a))}</p>`).join('')}
    <h2>${esc(p.ui.experience)}</h2>
    ${jobs}
  </main>
</div>
</body>
</html>`;
}

// ---------------------------------------------------------------- classic style

const classicLabels: Record<Locale, Record<string, string>> = {
  en: {
    objective: 'Objective', summary: 'Summary', experience: 'Experience', skills: 'Skills',
    education: 'Education', languages: 'Languages', location: 'Mogi das Cruzes, São Paulo, Brazil',
  },
  pt: {
    objective: 'Objetivo', summary: 'Resumo profissional', experience: 'Experiência profissional',
    skills: 'Habilidades técnicas', education: 'Formação', languages: 'Idiomas', location: 'Mogi das Cruzes – SP',
  },
};

function classicPeriod(locale: Locale, start: string | null, end: string | null, fallback: string, present: string) {
  if (locale !== 'pt') return fallback;
  const mmYyyy = (ym: string | null) => (ym ? `${ym.slice(5, 7)}/${ym.slice(0, 4)}` : present);
  return `${mmYyyy(start)} – ${mmYyyy(end)}`;
}

function renderClassic(locale: Locale): string {
  const p = content(locale);
  const l = classicLabels[locale];
  const site = `https://mhamaji.github.io${p.path}`;
  const headlineStack = (p.skills[0]?.items ?? []).slice(0, 3).join(', ');
  const contact = [
    phone && esc(phone),
    `<a href="mailto:${p.email}">${esc(p.email)}</a>`,
    `<a href="${p.links.linkedin}">${esc(bare(p.links.linkedin))}</a>`,
    `<a href="${p.links.github}">${esc(bare(p.links.github))}</a>`,
    `<a href="${site}">${esc(bare(site))}</a>`,
  ].filter(Boolean).join(' <span class="sep">|</span> ');

  const jobs = p.experience.map((j) => `
    <article class="job">
      <div class="row">
        <h3>${esc(j.title)} <span>· ${esc(j.company)}</span> <span class="loc">· ${esc(j.location)}</span></h3>
        <span class="dates">${esc(classicPeriod(locale, j.start, j.end, j.period, p.present))}</span>
      </div>
      <ul>${j.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>
    </article>`).join('');

  const skills = p.skills.map((g) =>
    `<li><strong>${esc(g.name)}:</strong> ${g.items.map((i) => esc(i.replace(/ · (.+)$/, ' ($1)'))).join(', ')}</li>`).join('');

  const education = p.education.map((e) =>
    `<div class="row"><span><strong>${esc(e.name)}</strong> · ${esc(e.school)}</span><span class="dates">${esc(e.years)}</span></div>`).join('');

  return `<!doctype html>
<html lang="${p.lang}">
<head>
<meta charset="utf-8">
<title>${esc(p.name)}</title>
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600;8..60,700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
  @page { size: A4; margin: 9mm 15mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0; font-family: 'Inter', -apple-system, 'Helvetica Neue', Arial, sans-serif;
    font-size: ${objective ? '8.7pt' : '8.9pt'}; line-height: 1.38; color: #111;
  }
  a { color: inherit; text-decoration: none; }
  header { text-align: center; margin-bottom: 3mm; }
  h1 { font-family: 'Source Serif 4', Georgia, serif; font-size: 21pt; font-weight: 700; margin: 0; letter-spacing: -.01em; }
  .headline { font-size: 10.5pt; margin: 1mm 0 .8mm; }
  .contact { font-size: 8.6pt; color: #333; margin: 0; }
  .sep { color: #aaa; padding: 0 .8mm; }
  h2 {
    font-family: 'Source Serif 4', Georgia, serif; font-size: 10.5pt; font-weight: 700;
    text-transform: uppercase; letter-spacing: .06em; margin: 3.6mm 0 1.6mm;
    padding-bottom: .8mm; border-bottom: .8pt solid #111;
  }
  p { margin: 0 0 1.4mm; }
  .objective { text-align: center; margin: 0 0 1mm; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 4mm; }
  .dates { white-space: nowrap; font-size: 8.6pt; color: #333; }
  .job { margin-bottom: 2.4mm; }
  .job h3 { font-size: 10pt; font-weight: 600; margin: 0; }
  .job h3 span { font-weight: 400; }
  .job h3 .loc { font-size: 8.6pt; color: #555; }
  .job .row { margin-bottom: .6mm; }
  ul { margin: 0; padding-left: 4.5mm; }
  li { margin-bottom: .4mm; }
  .plain { list-style: none; padding: 0; }
</style>
</head>
<body>
<header>
  <h1>${esc(p.name)}</h1>
  <p class="headline">${esc(p.role)} · ${esc(headlineStack)} · ${esc(l.location)}</p>
  <p class="contact">${contact}</p>
</header>
${objective ? `<p class="objective"><strong>${l.objective}:</strong> ${esc(objective)}</p>` : ''}
<h2>${l.summary}</h2>
${p.about.map((a) => `<p>${esc(stripHtml(a))}</p>`).join('')}
<h2>${l.experience}</h2>
${jobs}
<h2>${l.skills}</h2>
<ul class="plain">${skills}</ul>
<h2>${l.education}</h2>
${education}
<h2>${l.languages}</h2>
<p>${p.languages.map(esc).join(' · ')}</p>
</body>
</html>`;
}

mkdirSync(outDir, { recursive: true });
for (const locale of ['en', 'pt'] as const) {
  const localeStyle = site ? siteCvStyle[locale] : style;
  const base = cvBaseName(locale, localeStyle);
  const html = join(outDir, `${base}.html`);
  const pdf = join(outDir, `${base}.pdf`);
  writeFileSync(html, localeStyle === 'classic' ? renderClassic(locale) : render(locale));
  execFileSync(chrome, [
    '--headless',
    '--disable-gpu',
    '--no-pdf-header-footer',
    '--virtual-time-budget=5000',
    `--print-to-pdf=${pdf}`,
    pathToFileURL(html).href,
  ], { stdio: 'ignore' });
  console.log(pdf);
}
