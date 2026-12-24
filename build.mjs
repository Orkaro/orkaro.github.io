// Writes index.html (English) and pt/index.html from src/index.html.
// Text pairs are written as <<English|Português>> in the template. No dependencies.
import { readFileSync as read, writeFileSync as write, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const mark = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="mark" viewBox="4.5 4.5 23 23"><path fill="currentColor" d="%D%"/></symbol></svg>';
const markPath = read('src/mark.txt', 'utf8').trim();
const version = createHash('sha1').update(read('css/site.css')).update(read('js/site.js')).digest('hex').slice(0, 8);
const ask = {
  en: 'Create a landing page for Lumen, a specialty coffee shop: warm and minimal, with a menu, prices and a booking button.',
  pt: 'Crie a landing page da Lumen, uma cafeteria de cafés especiais: visual quente e minimalista, com cardápio, preços e um botão de reserva.',
};
const template = read('src/index.html', 'utf8');

for (const lang of ['en', 'pt']) {
  const pick = (en, pt) => (lang === 'en' ? en : pt);
  const words = ask[lang].split(' ');
  const html = template
    .replace(/%RUN (.+?)\|(.+?)\|(.+?)\|(.+?)\|(.+?)%/g, (_, id, time, cost, en, pt) => `<article role="tabpanel" id="r-${id}" aria-labelledby="t-${id}" tabindex="0"${id === 'site' ? '' : ' hidden'}>
        <div class="frame"><video muted loop playsinline preload="none" poster="/media/run-${id}.jpg" src="/media/run-${id}.mp4" aria-hidden="true"></video></div>
        <div class="run__facts"><blockquote>${pick(en, pt)}</blockquote><p>${time}</p><p>${pick('about $' + cost, 'cerca de US$ ' + cost.replace('.', ','))}</p></div>
      </article>`)
    .replace(/<<([\s\S]*?)\|([\s\S]*?)>>(?!>)/g, (_, en, pt) => pick(en, pt))
    .replace('%ASK%', words.map((w, i) => `<span style="--i:${(i / words.length).toFixed(3)}">${w}</span>`).join(' '))
    .replace('%SPRITE%', () => mark.replace('%D%', markPath) + read('src/sprite.html', 'utf8').trim())
    .replaceAll('%V%', version);
  if (/<<|>>|%[A-Z]+%/.test(html.replace(/>>>/g, ''))) throw new Error('Unresolved template token in ' + lang);
  if (lang === 'pt') mkdirSync('pt', { recursive: true });
  write(lang === 'en' ? 'index.html' : 'pt/index.html', html);
}
write('404.html', read('src/404.html', 'utf8').replaceAll('%V%', version));
console.log('built', version);
