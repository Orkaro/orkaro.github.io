// Shared pieces: header with panels, footer, and the product fragments used on several pages.
// Text pairs stay as <<English|Português>>; "@/" becomes "/" or "/pt/" in build.mjs.
import { readFileSync } from 'node:fs';
import { release } from './release.mjs';
export const partial = (name) => readFileSync(`src/partials/${name}.html`, 'utf8').trim();
export const _ = (en, pt) => `<<${en}|${pt}>>`;

const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5"/></svg>';
export const arrow = '<svg class="arr" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h9M8.5 4.5 12 8l-3.500 3.500"/></svg>';

/* ---------- visuals ---------- */
export const vis = (ground, inner, cls = '') => `<div class="vis vis--${ground} ${cls}">${inner}</div>`;
export const win = (name, w, h, alt = '', cls = '') => `<div class="win ${cls}"><img src="/media/ui-${name}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy"></div>`;
export const clip = (id, label) => `<div class="win win--clip"><video muted loop playsinline preload="none" poster="/media/run-${id}.jpg" src="/media/run-${id}.mp4" aria-label="${label}"></video></div>`;
const tick = '<svg class="tick" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.500 8.500 6.500 11.500 12.500 5"/></svg>';
const icon = (id) => `<svg aria-hidden="true"><use href="#i-${id}"/></svg>`;

export const ui = {
  contract: () => `<div class="ui"><div class="ui__h"><b>${_('Delivery', 'Entrega')}</b><span>2/3</span></div><ul class="proof">
    <li>${tick}<div><b>${_('Filter tasks by week', 'Filtrar tarefas por semana')}</b><span>${_('Its test passes', 'O teste passa')}</span></div><em>${_('Approved', 'Aprovado')}</em></li>
    <li>${tick}<div><b>${_('Works on a phone', 'Funciona no celular')}</b><span>${_('Used in a real browser', 'Usado em um navegador real')}</span></div><em>${_('Approved', 'Aprovado')}</em></li>
    <li class="open"><i></i><div><b>${_('Sends the weekly email', 'Envia o e-mail da semana')}</b><span>${_('No mail server to test with', 'Sem servidor de e-mail para testar')}</span></div><em>${_('Not verified', 'Não verificado')}</em></li></ul></div>`,
  models: () => `<div class="ui"><div class="ui__h"><b>${_('Your team', 'Seu time')}</b><span>${_('4 agents', '4 agentes')}</span></div><ul class="team">
    <li><b>${_('Researcher', 'Pesquisador')}</b><span>${icon('geminicli')}Gemini</span></li>
    <li><b>${_('Writer', 'Redator')}</b><span>${icon('claude')}Claude Sonnet</span></li>
    <li><b>${_('Developer', 'Desenvolvedor')}</b><span>${icon('claude')}Claude Opus</span></li>
    <li><b>${_('Reviewer', 'Revisor')}</b><span>${icon('openai')}GPT</span></li></ul></div>`,
  schedule: () => `<div class="ui"><div class="ui__h"><b>${_('Schedules', 'Agendamentos')}</b><span>${_('3 active', '3 ativos')}</span></div><ul class="sched">
    <li><b>${_('Certificate check', 'Conferir certificado')}</b><span>${_('Weekdays at 8:00', 'Dias úteis às 8h')}</span><i></i></li>
    <li><b>${_('New invoices to a table', 'Notas novas na planilha')}</b><span>${_('When a PDF lands in a folder', 'Quando um PDF cai na pasta')}</span><i></i></li>
    <li><b>${_('First reply to an issue', 'Primeira resposta da issue')}</b><span>${_('When an issue opens', 'Quando uma issue abre')}</span><i></i></li></ul></div>`,
  budget: () => `<div class="ui"><div class="ui__h"><b>${_('Monthly budget', 'Orçamento do mês')}</b><span>80%</span></div><p class="ui__n">${_('$40', 'US$ 40')} <span>${_('of $50', 'de US$ 50')}</span></p><div class="bar80"><i></i></div><p class="ui__s">${_('You were notified. At 100%, no new model call starts.', 'Você foi avisado. Em 100%, nenhuma chamada nova a modelos começa.')}</p></div>`,
  roles: () => `<div class="ui"><div class="ui__h"><b>${_('Members and roles', 'Membros e papéis')}</b></div><ul class="team">
    <li><b>${_('Owner', 'Dono')}</b><span>${_('Chooses owners', 'Escolhe os donos')}</span></li><li><b>Admin</b><span>${_('Providers, keys, budgets', 'Provedores, chaves, orçamentos')}</span></li>
    <li><b>${_('Member', 'Membro')}</b><span>${_('Chats, runs, approvals', 'Chats, execuções, aprovações')}</span></li><li><b>${_('Viewer', 'Leitor')}</b><span>${_('Reads, changes nothing', 'Lê, não muda nada')}</span></li></ul></div>`,
  diff: () => `<div class="ui ui--dark ui--code"><pre class="diff" aria-hidden="true"><code><i>src/filters.ts</i>
<span>  export function due(tasks, range) {</span>
<span>    if (range === 'today') return today(tasks)</span>
<ins>+   if (range === 'week') return week(tasks)</ins>
<span>    return tasks</span>
<span>  }</span></code></pre></div>`,
  api: () => `<div class="ui ui--dark ui--code"><pre class="code" role="img" aria-label="${_('Terminal: creating and running a workflow', 'Terminal: criando e executando um fluxo')}"><b>$</b> wf create "${_('Read the text I send\n  and write a one-page summary', 'Leia o texto que eu enviar\n  e escreva um resumo de uma página')}"
<b>$</b> wf run wf_… "${_('The text', 'O texto')}"</pre></div>`,
  mcp: () => `<div class="ui ui--dark ui--code"><pre class="code" role="img" aria-label="${_('Terminal: connecting Orkaro to Claude Code', 'Terminal: conectando o Orkaro ao Claude Code')}"><b>$</b> claude mcp add --transport http \\
    workflows http://127.0.0.1:8787/api/mcp \\
    --header "Authorization: Bearer $KEY"</pre></div>`,
  devices: () => `<div class="devices" aria-hidden="true"><img src="/media/lumen.jpg" alt="" loading="lazy" width="1280" height="800"><span><img src="/media/lumen-phone.jpg" alt="" loading="lazy" width="700" height="1400"></span></div>`,
  gate: () => partial('gate'),
  hub: () => `<div class="hub" role="img" aria-label="${_('Diagram: Orkaro connected to GitHub, Notion, Linear, Sentry, Jira and Stripe', 'Diagrama: Orkaro ligado a GitHub, Notion, Linear, Sentry, Jira e Stripe')}"><svg viewBox="0 0 600 400" aria-hidden="true"><g class="hub__w"><path d="M300 200C200 200 230 70 110 70"/><path d="M300 200H90"/><path d="M300 200C200 200 230 330 110 330"/><path d="M300 200C400 200 370 70 490 70"/><path d="M300 200H510"/><path d="M300 200C400 200 370 330 490 330"/></g><g class="hub__p"><path pathLength="1" d="M300 200C200 200 230 70 110 70"/><path pathLength="1" d="M300 200H90"/><path pathLength="1" d="M300 200C200 200 230 330 110 330"/><path pathLength="1" d="M300 200C400 200 370 70 490 70"/><path pathLength="1" d="M300 200H510"/><path pathLength="1" d="M300 200C400 200 370 330 490 330"/></g></svg><b><svg><use href="#mark"/></svg></b><span>GitHub</span><span>Notion</span><span>Linear</span><span>Sentry</span><span>Jira</span><span>Stripe</span></div>`,
};

/* ---------- navigation ---------- */
const nav = {
  product: [_('Product', 'Produto'), [
    ['product/agents/', _('Agent teams', 'Times de agentes'), _('A message becomes a plan, a team and a live run', 'Uma mensagem vira plano, time e execução ao vivo'), () => vis('blue', win('editor', 1700, 1000))],
    ['product/delivery/', _('Checked delivery', 'Entrega conferida'), _('Every promised item is tested or marked as not verified', 'Cada item prometido é testado ou marcado como não verificado'), () => vis('light', ui.contract())],
    ['product/control/', _('Approvals and limits', 'Aprovações e limites'), _('Rules for sending, spending and deleting', 'Regras para enviar, gastar e apagar'), () => vis('ink', ui.budget())],
    ['product/automation/', _('Automation and API', 'Automação e API'), _('Schedules, events, webhooks, API and MCP', 'Agendamentos, eventos, webhooks, API e MCP'), () => vis('blue', ui.schedule())],
  ]],
  solutions: [_('Solutions', 'Soluções'), [
    ['solutions/software/', _('Software teams', 'Times de software'), _('From a request to files, tests and a pull request', 'Do pedido aos arquivos, testes e pull request'), () => vis('light', win('code', 1000, 1100))],
    ['solutions/security/', _('Security reviews', 'Análises de segurança'), _('DNS, TLS, headers and a report with evidence', 'DNS, TLS, cabeçalhos e um relatório com evidências'), () => vis('ink', win('seccanvas', 1000, 640))],
    ['solutions/sales/', _('Sales and content', 'Vendas e conteúdo'), _('Proposals, emails and scripts from one brief', 'Propostas, e-mails e roteiros a partir de um pedido'), () => vis('blue', win('sales', 1000, 1100))],
    ['solutions/prototypes/', _('Prototypes and games', 'Protótipos e jogos'), _('Something you can open, click and play', 'Algo que você abre, clica e joga'), () => vis('light', win('game', 970, 546))],
  ]],
  resources: [_('Resources', 'Recursos'), [
    ...(release ? [['download/', _('Download', 'Baixar'), _('Orkaro for macOS, Windows and Linux', 'Orkaro para macOS, Windows e Linux'), () => vis('blue', `<div class="ui ui--dark ui--code"><pre class="code"><b>$</b> docker compose up -d --build</pre></div>`)]] : []),
    ['runs/', _('Real runs', 'Execuções reais'), _('Four recordings with time, tokens and cost', 'Quatro gravações com tempo, tokens e custo'), () => vis('ink', win('seccanvas', 1000, 640))],
    ['self-host/', _('Self-hosting', 'Na sua máquina'), _('What it needs, what stays and what leaves', 'O que precisa, o que fica e o que sai'), () => vis('blue', `<div class="ui ui--dark ui--code"><pre class="code"><b>$</b> docker compose up -d --build\n<i>✓</i> http://localhost:8787</pre></div>`)],
    ['#questions', _('Questions', 'Perguntas'), _('Keys, limits, teams and dates', 'Chaves, limites, equipes e datas'), () => vis('light', ui.models())],
  ]],
};
const flat = [['runs/', _('Real runs', 'Execuções reais')], ['pricing/', _('Pricing', 'Preços')], ['blog/', 'Blog']];

/** What a visitor can do today: download, or wait. */
export const start = release ? `<a class="btn btn--line" href="@/download/">${_('Download', 'Baixar')}</a>` : `<span class="soon">${_('Coming soon', 'Em breve')}</span>`;
export const words = {
  START: start,
  'HOST-PILL': release ? `<a class="pill" href="@/download/">${_('Download Community', 'Baixar o Community')}</a>` : `<span class="pill">${_('Coming soon', 'Em breve')}</span>`,
  'BUSINESS-SOON': release ? ` <span class="soon">${_('Coming soon', 'Em breve')}</span>` : '',
  'CLOSE-H': release ? _('Run Orkaro on your machine', 'Rode o Orkaro na sua máquina') : _('Orkaro is coming soon', 'O Orkaro chega em breve'),
  'CLOSE-A': release ? `<a class="btn btn--light" href="@/download/">${_('Download', 'Baixar')}</a>` : `<a class="btn btn--light" href="@/pricing/">${_('See the plans', 'Ver os planos')}</a>`,
  WHEN: release ? _('Today, on your own machine, with the free Community plan. The cloud version comes later and has no date yet.', 'Hoje, na sua máquina, com o plano gratuito Community. A versão na nuvem vem depois e ainda não tem data.') : _('Soon. There is no date yet.', 'Em breve. Ainda não há data.'),
  'OG-SOON': release ? '' : _(' Coming soon.', ' Em breve.'),
};

export const header = (path) => {
  const here = (p) => (p === path ? ' aria-current="page"' : '');
  const groups = Object.entries(nav);
  return `<header class="bar">
  <div class="bar__in">
    <a class="brand" href="@/" aria-label="${_('Orkaro, home', 'Orkaro, início')}"><svg aria-hidden="true"><use href="#mark"/></svg><span>Orkaro</span></a>
    <nav class="nav" aria-label="${_('Main', 'Principal')}">
      ${groups.map(([id, [name, items]]) => `<button type="button" aria-expanded="false" aria-controls="m-${id}"${items.some(([p]) => p === path && !flat.some(([f]) => f === p)) ? ' class="on"' : ''}>${name}${chev}</button>`).join('')}
      ${flat.map(([p, name]) => `<a href="@/${p}"${here(p)}>${name}</a>`).join('')}
    </nav>
    <div class="bar__end">
      <a class="bar__lang" href="%OTHER%" hreflang="<<pt-BR|en>>" lang="<<pt-BR|en>>" aria-label="${_('Ver em português', 'View in English')}">${_('PT', 'EN')}</a>
      <a class="btn btn--sm btn--film" href="@/#film">${_('Watch the film', 'Ver o filme')}</a>
      <button class="bar__menu" popovertarget="menu" aria-label="${_('Open menu', 'Abrir menu')}"><i></i><i></i></button>
    </div>
  </div>
  <div class="mega" id="mega"><div class="mega__box">
    ${groups.map(([id, [name, items]]) => `<div class="mega__p" id="m-${id}" role="group" aria-label="${name}"><ul>${items.map(([p, h, d]) => `<li><a href="@/${p}"${here(p)}><b>${h}</b><span>${d}</span></a></li>`).join('')}</ul><div class="mega__v" aria-hidden="true">${items.map(([, , , v]) => `<div class="pv">${v()}</div>`).join('')}</div></div>`).join('\n    ')}
  </div></div>
</header>
<nav id="menu" class="menu" popover aria-label="${_('Mobile menu', 'Menu no celular')}">
  ${groups.map(([, [name, items]], i) => `<details name="menu"${i ? '' : ' open'}><summary>${name}${chev}</summary>${items.map(([p, h]) => `<a href="@/${p}"${here(p)}>${h}</a>`).join('')}</details>`).join('\n  ')}
  <a class="menu__a" href="@/pricing/">${_('Pricing', 'Preços')}</a><a class="menu__a" href="@/blog/">Blog</a>
  <a class="btn btn--blue" href="@/#film">${_('Watch the film', 'Ver o filme')}</a>
</nav>`;
};

export const footer = () => `<footer class="foot">
  <div class="wrap foot__top">
    <div class="foot__b"><a class="brand" href="@/"><svg aria-hidden="true"><use href="#mark"/></svg><span>Orkaro</span></a><p>${_('A team of AI agents from one message.', 'Um time de agentes de IA a partir de uma mensagem.')}${release ? '' : _(' Coming soon.', ' Em breve.')}</p></div>
    ${Object.values(nav).map(([name, items]) => `<nav aria-label="${name}"><h2>${name}</h2>${items.map(([p, h]) => `<a href="@/${p}">${h}</a>`).join('')}</nav>`).join('\n    ')}
    <nav aria-label="Orkaro"><h2>Orkaro</h2><a href="@/pricing/">${_('Pricing', 'Preços')}</a><a href="@/blog/">Blog</a><a href="@/#film">${_('The film', 'O filme')}</a></nav>
  </div>
  <div class="foot__word" aria-hidden="true">ORKARO</div>
  <div class="wrap foot__row"><p>© 2026 Orkaro</p><p>${_('Product names and logos are trademarks of their owners.', 'Nomes e logos de produtos são marcas de seus donos.')}</p></div>
</footer>`;
