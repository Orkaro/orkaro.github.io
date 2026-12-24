// Writes every page in English and in Portuguese (/pt/), plus 404.html and sitemap.xml. No dependencies.
// Text pairs are written as <<English|Português>>. "@/" is the root of the page's language.
import { readFileSync as read, writeFileSync as write, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { header, footer, partial, vis, ui, arrow, words as text } from './src/parts.mjs';
import { pages, postCards } from './src/pages.mjs';

const markPath = read('src/mark.txt', 'utf8').trim();
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="4.5 4.5 23 23"><path fill="currentColor" d="${markPath}"/></symbol></svg>` + read('src/sprite.html', 'utf8').trim();
const version = createHash('sha1').update(read('css/site.css')).update(read('js/site.js')).digest('hex').slice(0, 8);
const site = 'https://orkaro.com';
const ask = {
  en: 'Create a landing page for Lumen, a specialty coffee shop: warm and minimal, with a menu, prices and a booking button.',
  pt: 'Crie a landing page da Lumen, uma cafeteria de cafés especiais: visual quente e minimalista, com cardápio, preços e um botão de reserva.',
};
const home = { path: '', html: read('src/index.html', 'utf8') };
const shell = read('src/page.html', 'utf8');

const render = (page, lang) => {
  const pick = (en, pt) => (lang === 'en' ? en : pt);
  const base = pick('/', '/pt/'), words = ask[lang].split(' ');
  const tokens = {
    ...text, BODY: page.body, HEADER: header(page.path), FOOTER: footer(), PRICING: partial('pricing'), FAQ: partial('faq'), CLOSE: partial('close'), LOGOS: partial('logos'), POSTS: postCards(),
    'V-DELIVERY': vis('light', ui.contract()), 'V-GATE': vis('blue', ui.gate()), 'V-MODELS': vis('ink', ui.models()), 'V-SCHEDULE': vis('blue', ui.schedule()),
    ARROW: arrow, TITLE: page.path === 'runs/' || !page.title ? `${page.title} | Orkaro` : /Orkaro/.test(page.title) ? page.title : `${page.title} | Orkaro`,
    DESC: page.desc, URL: site + base + page.path, PATH: page.path, CLS: page.cls || '', OTHER: pick('/pt/', '/') + page.path, V: version,
    ASK: words.map((w, i) => `<span style="--i:${(i / words.length).toFixed(3)}">${w}</span>`).join(' '), SPRITE: sprite,
  };
  let html = page.html || shell;
  for (let i = 0; i < 3; i++) html = html.replace(/%([A-Z][A-Z-]*)%/g, (all, k) => (k in tokens ? tokens[k] : all));
  html = html
    .replace(/%RUN (.+?)\|(.+?)\|(.+?)\|(.+?)\|(.+?)%/g, (_, id, time, cost, en, pt) => `<article role="tabpanel" id="r-${id}" aria-labelledby="t-${id}" tabindex="0"${id === 'site' ? '' : ' hidden'}>
        <div class="frame"><video muted loop playsinline preload="none" poster="/media/run-${id}.jpg" src="/media/run-${id}.mp4" aria-hidden="true"></video></div>
        <div class="run__facts"><blockquote>${pick(en, pt)}</blockquote><p>${time}</p><p>${pick('about $' + cost, 'cerca de US$ ' + cost.replace('.', ','))}</p></div>
      </article>`)
    .replace(/<<([\s\S]*?)\|([\s\S]*?)>>(?!>)/g, (_, en, pt) => pick(en, pt))
    .replace(/"@\/#questions"/g, `"${base}#questions"`)
    .replaceAll('"@/', `"${base}`);
  const left = html.match(/<<|%[A-Z][A-Z-]+%|"@\//);
  if (left) throw new Error(`Unresolved "${left[0]}" in /${page.path} (${lang}): ${html.slice(left.index - 80, left.index + 80)}`);
  const dir = (lang === 'pt' ? 'pt/' : '') + page.path;
  if (dir) mkdirSync(dir, { recursive: true });
  write(dir + 'index.html', html);
};

const all = [home, ...pages];
for (const page of all) for (const lang of ['en', 'pt']) render(page, lang);
write('404.html', read('src/404.html', 'utf8').replaceAll('%V%', version));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${all.flatMap(({ path }) => ['/', '/pt/'].map((b) => `  <url><loc>${site}${b}${path}</loc></url>`)).join('\n')}\n</urlset>\n`);
console.log('built', all.length * 2, 'pages', version);
