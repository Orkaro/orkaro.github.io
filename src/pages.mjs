// Every page except the home. Each one is { path, title, desc, body }.
import { _, vis, win, clip, ui, arrow, partial, start } from './parts.mjs';
import { release } from './release.mjs';

const more = (href, text) => `<a class="more" href="@/${href}">${text}${arrow}</a>`;
const film = `<a class="btn btn--blue" href="@/#film">${_('Watch the film', 'Ver o filme')}</a>`;
const plans = `<a class="btn btn--line" href="@/pricing/">${_('See the plans', 'Ver os planos')}</a>`;
const soon = start;

const top = (h1, p, visual, cls = '') => `<section class="top ${cls}"><div class="wrap">
  <div class="top__t"><h1>${h1}</h1><div><p>${p}</p><div class="row">${film}${plans}${soon}</div></div></div>
  ${visual}</div></section>`;
const split = (h2, p, list, visual, cls = '') => `<section class="sec ${cls}"><div class="wrap split"><div class="split__t"><h2>${h2}</h2><p>${p}</p>${list ? `<ul class="ticks">${list.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}</div>${visual}</div></section>`;
const trio = (h2, items, cls = '') => `<section class="sec ${cls}"><div class="wrap"><h2 class="sec__h">${h2}</h2><div class="trio">${items.map(([h, p, link]) => `<div><h3>${h}</h3><p>${p}</p>${link || ''}</div>`).join('')}</div></div></section>`;
const table = (h2, p, head, rows, cls = '') => `<section class="sec ${cls}"><div class="wrap"><div class="head"><h2>${h2}</h2><p>${p}</p></div><div class="scroll" tabindex="0" role="region" aria-label="${h2}"><table class="grid-t"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></section>`;
const next = (items) => `<nav class="next" aria-label="${_('Keep reading', 'Continue lendo')}"><div class="wrap">${items.map(([href, h, p]) => `<a href="@/${href}"><b>${h}${arrow}</b><span>${p}</span></a>`).join('')}</div></nav>`;
const close = () => partial('close');

const N = {
  agents: ['product/agents/', _('Agent teams', 'Times de agentes'), _('How one message becomes a plan', 'Como uma mensagem vira um plano')],
  delivery: ['product/delivery/', _('Checked delivery', 'Entrega conferida'), _('How a run proves it is done', 'Como uma execução prova que terminou')],
  control: ['product/control/', _('Approvals and limits', 'Aprovações e limites'), _('What agents may do by themselves', 'O que os agentes podem fazer sozinhos')],
  automation: ['product/automation/', _('Automation and API', 'Automação e API'), _('Runs that start without you', 'Execuções que começam sem você')],
  runs: ['runs/', _('Real runs', 'Execuções reais'), _('Four recordings with time and cost', 'Quatro gravações com tempo e custo')],
  host: ['self-host/', _('Self-hosting', 'Na sua máquina'), _('Orkaro on your computer or server', 'Orkaro no seu computador ou servidor')],
  pricing: ['pricing/', _('Pricing', 'Preços'), _('Cloud and self-host plans', 'Planos na nuvem e na sua máquina')],
};

/* ---------- product ---------- */
const product = [
  {
    path: 'product/agents/', title: _('Agent teams', 'Times de agentes'),
    desc: _('Orkaro plans a team of AI agents from one chat message, gives each one a model and runs them live on a canvas.', 'O Orkaro planeja um time de agentes de IA a partir de uma mensagem, dá um modelo a cada um e executa tudo ao vivo em um canvas.'),
    body: top(_('One message plans the whole team', 'Uma mensagem planeja o time inteiro'), _('Orkaro reads your request, decides which roles it needs and what can run at the same time, and draws the workflow. You can change any of it.', 'O Orkaro lê o pedido, decide de quais papéis precisa e o que pode rodar ao mesmo tempo, e desenha o fluxo. Você pode mudar tudo.'), vis('blue', win('editor', 1700, 1000, _('The Orkaro editor with a four-agent workflow for a landing page', 'O editor do Orkaro com o fluxo de uma landing page')), 'vis--hero'))
      + split(_('Read the plan before it runs', 'Leia o plano antes de executar'), _('Use Plan mode and nothing starts until you say so. The plan lists the agents, what you will receive, and what similar work usually costs and takes.', 'No modo Plan, nada começa sem o seu aval. O plano lista os agentes, o que você vai receber e quanto um trabalho parecido costuma custar e demorar.'), [_('Edit it in the chat or on the canvas', 'Edite pelo chat ou no canvas'), _('Add an approval step anywhere', 'Coloque uma etapa de aprovação onde quiser'), _('Run it again later with new input', 'Execute de novo depois com outros dados')], vis('light', win('plan', 800, 1120, _('A plan in the chat: agents, deliverables, estimated cost and time', 'Um plano no chat: agentes, entregas, custo e tempo estimados')), 'vis--tall'))
      + split(_('A model for each job', 'Um modelo para cada função'), _('Use a stronger model where it matters and a cheaper one for the rest. Orkaro suggests the match, and you can fix it by hand for any agent.', 'Use um modelo mais forte onde importa e um mais barato no resto. O Orkaro sugere a combinação, e você pode definir à mão para qualquer agente.'), null, vis('ink', ui.models()), 'split--flip')
      + `<section class="plans"><div class="wrap"><div class="head"><h2>${_('Bring the AI plans you already pay for', 'Traga os planos de IA que você já paga')}</h2><p>${_('Eight official command-line apps, API keys from more than 35 providers, and local models through Ollama or LM Studio.', 'Oito aplicativos oficiais de linha de comando, chaves de API de mais de 35 provedores e modelos locais com Ollama ou LM Studio.')}</p></div>${partial('logos')}</div></section>`
      + split(_('Watch it live, or close the tab', 'Acompanhe ao vivo ou feche a aba'), _('Every step streams to the canvas: what each agent is writing, the tools it calls, tokens and estimated cost. The run lives on the server, so it goes on when you leave.', 'Cada etapa aparece no canvas: o que o agente está escrevendo, as ferramentas que usa, tokens e custo estimado. A execução fica no servidor e continua quando você sai.'), [_('Open any step to see its full answer', 'Abra qualquer etapa e veja a resposta completa'), _('Redo the work from the step you choose', 'Refaça o trabalho a partir da etapa que escolher')], vis('light', win('seccanvas', 1000, 640, _('A security run on the canvas, with every step done', 'Uma execução de segurança no canvas, com todas as etapas prontas')), 'vis--wide'))
      + trio(_('What the team keeps for next time', 'O que o time guarda para a próxima vez'), [
        [_('One codebase per project', 'Um código por projeto'), _('A new chat starts from the files the last one left. A fix changes those files instead of building everything again.', 'Um chat novo começa dos arquivos que o último deixou. Um ajuste muda esses arquivos em vez de refazer tudo.')],
        [_('Project memory', 'Memória do projeto'), _('After each run, a short note records what was decided. The planner and every agent read it.', 'Depois de cada execução, uma nota curta registra o que foi decidido. O planejador e todos os agentes leem.')],
        [_('Skills', 'Skills'), _('Save instructions such as your brand voice once, then call them with a slash or attach them to an agent.', 'Salve instruções, como a voz da sua marca, uma vez. Depois chame com uma barra ou ligue a um agente.')],
      ]) + next([N.delivery, N.runs]) + close(),
  },
  {
    path: 'product/delivery/', title: _('Checked delivery', 'Entrega conferida'),
    desc: _('Orkaro writes down what you will receive, tests each item at the end and says so when something could not be verified.', 'O Orkaro escreve o que você vai receber, testa cada item no final e avisa quando algo não pôde ser verificado.'),
    body: top(_('Done means someone checked', 'Pronto quer dizer conferido'), _('Before the work starts, Orkaro writes down what you will have in hand. At the end, an agent that did none of the work checks every item.', 'Antes de começar, o Orkaro escreve o que você terá em mãos. No fim, um agente que não participou do trabalho confere cada item.'), vis('light', ui.contract(), 'vis--hero vis--ui'), 'top--mist')
      + table(_('Each kind of work has its own proof', 'Cada tipo de trabalho tem sua prova'), _('An agent saying it did something never counts as proof.', 'Um agente dizer que fez nunca vale como prova.'), [_('You asked for', 'Você pediu'), _('How it is proved', 'Como é provado')], [
        [_('Code', 'Código'), _('It builds, its tests pass, and anything with a screen is tried in a browser.', 'Compila, os testes passam, e o que tem tela é experimentado em um navegador.')],
        [_('Research', 'Pesquisa'), _('Every important claim has a source, and the source page says it.', 'Toda afirmação importante tem uma fonte, e a página da fonte confirma.')],
        [_('Data', 'Dados'), _('Totals and counts are computed again from the source and compared.', 'Totais e contagens são recalculados a partir da origem e comparados.')],
        [_('Document', 'Documento'), _('It covers every point, in the format, length and language asked for.', 'Cobre todos os pontos, no formato, tamanho e idioma pedidos.')],
        [_('Action elsewhere', 'Ação em outro sistema'), _('The change is read back from the other system.', 'A mudança é lida de volta no outro sistema.')],
      ])
      + split(_('It opens the app and uses it', 'Ele abre o app e usa'), _('Orkaro starts what the agents built and opens it at desktop and phone size. The checking agent clicks, types and fills in forms, and the screenshots stay with the run.', 'O Orkaro inicia o que os agentes criaram e abre no tamanho de computador e de celular. O agente que confere clica, digita e preenche formulários, e as imagens ficam com a execução.'), [_('An empty browser profile, never yours', 'Um perfil de navegador vazio, nunca o seu'), _('Errors and missing files are noted', 'Erros e arquivos ausentes são anotados')], vis('blue', ui.devices(), 'vis--devices'))
      + split(_('Tests are written before the code', 'Os testes vêm antes do código'), _('For software, one agent writes the acceptance tests while there is no code to look at. They are locked, must fail at first, and run again at the end.', 'Em software, um agente escreve os testes de aceitação enquanto ainda não há código para olhar. Eles ficam travados, precisam falhar no início e rodam de novo no final.'), null, vis('ink', `<div class="ui ui--dark ui--code"><pre class="code"><i>acceptance/filters.test.ts</i>\n\ntest('week shows the next 7 days')\n\n<s>✕</s> ${_('before the code', 'antes do código')}\n<i>✓</i> ${_('after the code', 'depois do código')}</pre></div>`), 'split--flip mist')
      + trio(_('Three honest answers', 'Três respostas honestas'), [
        [_('Approved', 'Aprovado'), _('The check saw it, and it meets every criterion.', 'A conferência viu, e atende a todos os critérios.')],
        [_('Failed', 'Reprovado'), _('Something is missing or wrong. The step that owes it gets one chance to finish, and it is checked again.', 'Falta algo ou está errado. A etapa responsável tem uma chance de terminar, e o item é conferido de novo.')],
        [_('Not verified', 'Não verificado'), _('There was no way to check it here. Orkaro says so and leaves it for you to look at.', 'Não havia como conferir aqui. O Orkaro avisa e deixa para você olhar.')],
      ]) + next([N.control, N.agents]) + close(),
  },
  {
    path: 'product/control/', title: _('Approvals and limits', 'Aprovações e limites'),
    desc: _('Agents ask before they send, spend or delete. Set budgets, roles and access for every project.', 'Os agentes perguntam antes de enviar, gastar ou apagar. Defina orçamentos, papéis e acesso.'),
    body: top(_('You decide what agents may do', 'Você decide o que os agentes podem fazer'), _('Agents create and edit on their own. When an action sends, spends or deletes, the step stops and shows you exactly what is about to happen.', 'Os agentes criam e editam sozinhos. Quando uma ação envia, gasta ou apaga, a etapa para e mostra exatamente o que vai acontecer.'), vis('blue', ui.gate(), 'vis--hero vis--ui'))
      + trio(_('Answer from wherever you are', 'Responda de onde estiver'), [
        ['Telegram', _('The message has the buttons. It works from anywhere, with no public address.', 'A mensagem já traz os botões. Funciona de qualquer lugar, sem endereço público.')],
        ['Slack, Discord, ntfy', _('You get a link to a page that confirms the choice. Opening the link decides nothing.', 'Você recebe um link para uma página que confirma a escolha. Abrir o link não decide nada.')],
        [_('In Orkaro', 'No Orkaro'), _('Approve once, always allow that action in this workflow, or type what you want instead.', 'Aprove uma vez, permita sempre aquela ação neste fluxo ou escreva o que prefere.')],
      ])
      + split(_('Budgets that really stop the run', 'Orçamentos que param de verdade'), _('Set a limit in dollars or tokens, per day or per month, for everything or for one project. At 80% you hear about it. At 100% runs stop and keep every finished step.', 'Defina um limite em dólares ou tokens, por dia ou por mês, para tudo ou para um projeto. Em 80% você é avisado. Em 100% as execuções param e guardam o que já terminou.'), null, vis('light', ui.budget()), 'split--flip mist')
      + split(_('A sandbox by default', 'Isolado por padrão'), _('Agents run commands in a throwaway container that sees only a copy of the project. Access to the whole machine exists, but someone has to turn it on and confirm it, and a red label stays on the chat.', 'Os agentes executam comandos em um contêiner descartável que só vê uma cópia do projeto. O acesso à máquina inteira existe, mas alguém precisa ligar e confirmar, e um aviso vermelho fica no chat.'), [_('2 CPUs, 2 GB of memory and a time limit', '2 CPUs, 2 GB de memória e limite de tempo'), _('No extra privileges inside the container', 'Sem privilégios extras dentro do contêiner'), _('Web pages are treated as data, not as orders', 'Páginas da web são tratadas como dados, não como ordens')], vis('ink', `<div class="ui ui--dark ui--code"><pre class="code"><b>$</b> npm test\n<i>${_('container', 'contêiner')}</i>  node\n<i>${_('folder', 'pasta')}</i>     /work ${_('(a copy)', '(uma cópia)')}\n<i>${_('limits', 'limites')}</i>   2 CPU, 2 GB, 180 s</pre></div>`))
      + split(_('Roles for a shared space', 'Papéis para um espaço comum'), _('An organization has its own projects, keys, budgets and settings. Your personal space stays private, even from the owners.', 'Uma organização tem seus próprios projetos, chaves, orçamentos e ajustes. Seu espaço pessoal continua privado, até para os donos.'), null, vis('blue', ui.roles()), 'split--flip')
      + next([N.automation, N.host]) + close(),
  },
  {
    path: 'product/automation/', title: _('Automation and API', 'Automação e API'),
    desc: _('Run workflows on a schedule, when something new appears, from a webhook, the API, the command line or Claude Code.', 'Execute fluxos com hora marcada, quando algo novo aparece, por webhook, API, linha de comando ou Claude Code.'),
    body: top(_('Work that starts without you', 'Trabalho que começa sem você'), _('Say when as well as what. Orkaro builds the workflow, sets the timer and posts each result back in the same chat.', 'Diga quando, além do quê. O Orkaro monta o fluxo, marca o horário e publica cada resultado no mesmo chat.'), vis('ink', ui.schedule(), 'vis--hero vis--ui'), 'top--mist')
      + trio(_('Three ways to start a run', 'Três jeitos de começar uma execução'), [
        [_('A time', 'Um horário'), _('Once, every few minutes, on weekdays, weekly or monthly. A run missed while the machine was off happens once when it is back.', 'Uma vez, a cada poucos minutos, em dias úteis, por semana ou por mês. Se a máquina estava desligada, a execução perdida acontece uma vez na volta.')],
        [_('Something new', 'Algo novo'), _('A feed, a page, a folder or a tool such as your mail. Each new item is handled once, with a daily limit.', 'Um feed, uma página, uma pasta ou uma ferramenta como seu e-mail. Cada item novo é tratado uma vez, com limite diário.')],
        [_('A webhook', 'Um webhook'), _('Every workflow has its own secret address. Another system calls it and sends the input.', 'Cada fluxo tem um endereço secreto só dele. Outro sistema chama e envia os dados.')],
      ])
      + split(_('Notified when it matters', 'Avisos quando importa'), _('Choose for each schedule: when the result changes, after every run, only when it fails, or never. Messages reach Slack, Discord, Telegram, ntfy or your own webhook.', 'Escolha para cada agendamento: quando o resultado muda, depois de toda execução, só quando falha ou nunca. As mensagens chegam no Slack, Discord, Telegram, ntfy ou no seu webhook.'), null, vis('light', `<div class="ui"><div class="ui__h"><b>${_('Certificate check', 'Conferir certificado')}</b><span>8:00</span></div><p class="ui__m">${_('The result changed since yesterday: the certificate of example.com expires in 14 days.', 'O resultado mudou desde ontem: o certificado de example.com vence em 14 dias.')}</p></div>`))
      + split(_('Your tools, through MCP', 'Suas ferramentas, por MCP'), _('Connect GitHub, Notion, Linear, Sentry, Jira, Stripe and other ready-made servers, or paste the address of any MCP server. Each agent gets only the tools you give it.', 'Conecte GitHub, Notion, Linear, Sentry, Jira, Stripe e outros servidores prontos, ou cole o endereço de qualquer servidor MCP. Cada agente recebe só as ferramentas que você der.'), null, vis('blue', ui.hub()), 'split--flip')
      + `<section class="sec dark"><div class="wrap"><div class="head"><h2>${_('Call it from your code', 'Chame do seu código')}</h2><p>${_('A REST API, a command line and a TypeScript client, with keys that can be limited to chosen workflows. Claude Code and Codex can also create and run workflows, because Orkaro is an MCP server too.', 'Uma API REST, uma linha de comando e um cliente TypeScript, com chaves que podem valer só para alguns fluxos. O Claude Code e o Codex também criam e executam fluxos, porque o Orkaro também é um servidor MCP.')}</p></div><div class="duo">${vis('ink', ui.api())}${vis('blue', ui.mcp())}</div></div></section>`
      + next([N.control, N.agents]) + close(),
  },
];

/* ---------- solutions ---------- */
const solution = (s) => ({
  path: `solutions/${s.id}/`, title: s.title, desc: s.desc,
  body: `<section class="top top--sol"><div class="wrap"><div class="top__t"><h1>${s.h1}</h1><div><p>${s.p}</p><div class="row">${film}${plans}${soon}</div></div></div>${vis(s.ground, clip(s.run, s.label), 'vis--hero')}
    <dl class="nums"><div><dt>${_('Time', 'Tempo')}</dt><dd>${s.time}</dd></div><div><dt>${_('Estimated model cost', 'Custo estimado dos modelos')}</dt><dd>${s.cost}</dd></div><div><dt>${_('Steps', 'Etapas')}</dt><dd>${s.team.length}</dd></div><div><dt>${_('Tokens read, from cache', 'Tokens lidos, do cache')}</dt><dd>${s.cache}</dd></div></dl></div></section>
  <section class="sec mist"><div class="wrap ask-g"><div><h2>${_('The request', 'O pedido')}</h2><blockquote>${s.ask}</blockquote></div><div><h3>${_('Who worked on it', 'Quem trabalhou')}</h3><ol class="crew">${s.team.map((x) => `<li>${x}</li>`).join('')}</ol><h3>${_('What came back', 'O que voltou')}</h3><ul class="ticks">${s.got.map((x) => `<li>${x}</li>`).join('')}</ul></div></div></section>`
    + split(s.s1[0], s.s1[1], s.s1[2], vis(...s.s1[3]), s.s1[4] || '')
    + trio(s.t[0], s.t[1], 'mist')
    + `<section class="sec"><div class="wrap"><h2 class="sec__h">${_('Other requests to start from', 'Outros pedidos para começar')}</h2><ul class="asks">${s.asks.map((x) => `<li>${x}</li>`).join('')}</ul></div></section>` + next(s.next) + close(),
});
const S = {
  software: ['solutions/software/', _('Software teams', 'Times de software'), _('Files, tests and a pull request', 'Arquivos, testes e pull request')],
  security: ['solutions/security/', _('Security reviews', 'Análises de segurança'), _('A report with evidence', 'Um relatório com evidências')],
  sales: ['solutions/sales/', _('Sales and content', 'Vendas e conteúdo'), _('A launch kit from one brief', 'Um material de lançamento a partir de um pedido')],
  prototypes: ['solutions/prototypes/', _('Prototypes and games', 'Protótipos e jogos'), _('Something you can play today', 'Algo que você joga hoje')],
};
const solutions = [
  {
    id: 'software', run: 'site', ground: 'light', time: '5 min 12 s', cost: _('$1.13', 'US$ 1,13'), cache: '71%',
    title: _('Orkaro for software teams', 'Orkaro para times de software'), desc: _('Agents that plan, write, test and open a pull request, with a diff you can revert.', 'Agentes que planejam, escrevem, testam e abrem um pull request, com um diff que você pode reverter.'),
    h1: _('Ship the request, not a snippet', 'Entregue o pedido, não um trecho'), p: _('Orkaro works on the whole project: it reads the code, changes only the files that need it, runs the tests and prepares the pull request.', 'O Orkaro trabalha no projeto inteiro: lê o código, muda só os arquivos necessários, roda os testes e prepara o pull request.'),
    label: _('Recording: a landing page built by Orkaro', 'Gravação: uma landing page criada pelo Orkaro'),
    ask: _('Create a landing page for Lumen, a specialty coffee shop: warm and minimal, with a menu, prices and a booking button that opens a form.', 'Crie a landing page da Lumen, uma cafeteria de cafés especiais: visual quente e minimalista, seção de cardápio com preços e um botão de reserva que abre um formulário.'),
    team: [_('Start', 'Início'), _('Writer', 'Redator'), _('Art director', 'Diretor de arte'), _('Front-end developer', 'Desenvolvedor front-end'), _('Preview', 'Pré-visualização')],
    got: [_('The page, warm and minimal', 'A página, com visual quente e minimalista'), _('A menu with prices', 'O cardápio com preços'), _('A booking button that opens a form', 'O botão de reserva que abre um formulário')],
    s1: [_('Every file, open for review', 'Cada arquivo, aberto para revisão'), _('The code tab has an editor, the diff and a revert for each change. Commands run in a container picked for your stack: Node, Python, Rust or Go.', 'A aba de código tem um editor, o diff e a opção de reverter cada mudança. Os comandos rodam em um contêiner escolhido para o seu projeto: Node, Python, Rust ou Go.'), null, ['blue', win('code', 1000, 1100, _('The code tab with the page’s files', 'A aba de código com os arquivos da página')), 'vis--tall']],
    t: [_('From the chat to the pull request', 'Do chat ao pull request'), [
      [_('Only your changes', 'Só as suas mudanças'), _('Orkaro compares the project with the repository and lists what will change. What others changed meanwhile is kept.', 'O Orkaro compara o projeto com o repositório e lista o que vai mudar. O que outros mudaram nesse meio-tempo é mantido.')],
      [_('No secrets', 'Sem segredos'), _('Files that look like secrets, such as .env and keys, are left out. Pushes are never forced.', 'Arquivos que parecem segredos, como .env e chaves, ficam de fora. Nenhum push é forçado.')],
      [_('Review with AI', 'Revisão com IA'), _('Get comments with file and line on any open pull request. Nothing is posted until you choose.', 'Receba comentários com arquivo e linha em qualquer pull request aberto. Nada é publicado sem você escolher.')]]],
    asks: [_('Add a filter by week to the task list and keep the current tests passing.', 'Adicione um filtro por semana na lista de tarefas e mantenha os testes atuais passando.'), _('When a new issue is opened, find the likely cause in the code and draft a reply.', 'Quando uma issue nova abrir, encontre a causa provável no código e rascunhe uma resposta.'), _('Build an interactive kanban board with drag and drop and local storage.', 'Crie um quadro kanban interativo com arrastar e soltar e armazenamento local.')],
    next: [N.delivery, S.prototypes],
  },
  {
    id: 'security', run: 'security', ground: 'ink', time: '7 min 1 s', cost: _('$1.02', 'US$ 1,02'), cache: '73%',
    title: _('Orkaro for security reviews', 'Orkaro para análises de segurança'), desc: _('Agents that check DNS, TLS, headers and ports with your authorisation, and write a report with evidence.', 'Agentes que verificam DNS, TLS, cabeçalhos e portas com a sua autorização e escrevem um relatório com evidências.'),
    h1: _('An attack surface report with evidence', 'Um relatório de superfície de ataque com evidências'), p: _('Several analysts work at the same time with real network checks. One more agent joins the findings and says what was not tested.', 'Vários analistas trabalham ao mesmo tempo com verificações de rede reais. Mais um agente junta os achados e diz o que não foi testado.'),
    label: _('Recording: a survey of example.com', 'Gravação: um levantamento de example.com'),
    ask: _('Survey the attack surface of example.com: DNS, TLS, security headers and common ports, and write a findings report with evidence.', 'Faça um levantamento de superfície de ataque do domínio example.com: DNS, TLS, cabeçalhos de segurança e portas comuns, e escreva um relatório de achados com evidências.'),
    team: [_('Start', 'Início'), _('DNS analyst', 'Analista de DNS'), _('TLS and HTTP analyst', 'Analista de TLS e HTTP'), _('Port scan authorisation', 'Autorizar varredura de portas'), _('Port analyst', 'Analista de portas'), _('Security writer', 'Redator de segurança'), _('Report', 'Relatório')],
    got: [_('Two confirmed findings of low severity', 'Dois achados confirmados de severidade baixa'), _('The tool behind each check', 'A ferramenta usada em cada verificação'), _('A list of what was left untested', 'A lista do que ficou sem teste')],
    s1: [_('It asked before scanning ports', 'Ele perguntou antes de varrer portas'), _('The plan put an approval step ahead of the scan. Nobody confirmed the authorisation, so the scan did not happen, and the report says that in plain words.', 'O plano colocou uma etapa de aprovação antes da varredura. Ninguém confirmou a autorização, então a varredura não aconteceu, e o relatório diz isso com todas as letras.'), [_('Only test systems you own or are authorised to test', 'Teste só sistemas seus ou com autorização')], ['blue', win('report', 1000, 1100, _('The security report, with scope and methods', 'O relatório de segurança, com escopo e métodos')), 'vis--tall']],
    t: [_('Checks that agents can run', 'Verificações que os agentes fazem'), [
      [_('DNS and subdomains', 'DNS e subdomínios'), _('Records of a name, and subdomains found in certificate transparency logs.', 'Registros de um nome e subdomínios encontrados em registros públicos de certificados.')],
      [_('TLS and headers', 'TLS e cabeçalhos'), _('Certificate, protocol and a grade for the HTTP security headers.', 'Certificado, protocolo e uma nota para os cabeçalhos de segurança HTTP.')],
      [_('Ports', 'Portas'), _('A TCP scan of up to 1,024 ports, after you confirm that you may do it.', 'Uma varredura TCP de até 1.024 portas, depois que você confirma que pode fazer.')]]],
    asks: [_('Every weekday at 8:00, check the certificate and the security headers of our site and tell me what changed.', 'Todo dia útil às 8h, confira o certificado e os cabeçalhos de segurança do nosso site e me diga o que mudou.'), _('Review this repository for secrets, risky dependencies and missing input checks.', 'Revise este repositório em busca de segredos, dependências arriscadas e entradas sem validação.'), _('Turn this list of findings into a report for the board, one page long.', 'Transforme esta lista de achados em um relatório de uma página para a diretoria.')],
    next: [N.control, S.software],
  },
  {
    id: 'sales', run: 'sales', ground: 'blue', time: '5 min 8 s', cost: _('$1.46', 'US$ 1,46'), cache: '89%',
    title: _('Orkaro for sales and content', 'Orkaro para vendas e conteúdo'), desc: _('A strategist, writers and an editor that turn one brief into a proposal, emails and a call script.', 'Um estrategista, redatores e um editor que transformam um pedido em proposta, e-mails e roteiro de ligação.'),
    h1: _('A launch kit written by a team', 'Um material de lançamento escrito por um time'), p: _('One agent sets the positioning. Three write at the same time from it. An editor reads everything and makes the pieces agree.', 'Um agente define o posicionamento. Três escrevem ao mesmo tempo a partir dele. Um editor lê tudo e faz as peças combinarem.'),
    label: _('Recording: launch material for a CRM', 'Gravação: material de lançamento de um CRM'),
    ask: _('Prepare the launch material for Nexo, a CRM for small businesses: a one-page proposal, three outreach emails and a call script.', 'Monte o material de lançamento de um CRM chamado Nexo para pequenas empresas: uma proposta comercial de uma página, três e-mails de prospecção e um roteiro de ligação.'),
    team: [_('Start', 'Início'), _('Product strategist', 'Estrategista de produto'), _('Proposal writer', 'Redator de propostas'), _('Email writer', 'Redator de e-mails'), _('Sales specialist', 'Especialista em vendas'), _('Chief editor', 'Editor-chefe'), _('Launch material', 'Material de lançamento')],
    got: [_('A one-page proposal', 'Uma proposta comercial de uma página'), _('Three outreach emails', 'Três e-mails de prospecção'), _('A call script', 'Um roteiro de ligação')],
    s1: [_('Missing facts stay marked', 'O que falta fica marcado'), _('The brief had no prices and no feature list. Instead of inventing them, the agents left those claims out and marked what the team has to confirm.', 'O pedido não tinha preços nem lista de funções. Em vez de inventar, os agentes deixaram essas afirmações de fora e marcaram o que a equipe precisa confirmar.'), null, ['light', win('sales', 1000, 1100, _('The proposal and the first email', 'A proposta e o primeiro e-mail')), 'vis--tall']],
    t: [_('Your voice in every piece', 'A sua voz em cada peça'), [
      [_('Brand skill', 'Skill da marca'), _('Write your tone and rules once. Any agent can use them.', 'Escreva seu tom e suas regras uma vez. Qualquer agente pode usar.')],
      [_('Learned rules', 'Regras aprendidas'), _('Say “from now on, always cite sources” in the chat, and every agent follows it.', 'Diga no chat “de agora em diante, sempre cite as fontes”, e todos os agentes seguem.')],
      [_('You press send', 'Quem envia é você'), _('Emails and posts wait for your approval, with the full text in view.', 'E-mails e publicações esperam sua aprovação, com o texto completo à vista.')]]],
    asks: [_('Every Monday, research what our three competitors shipped and send me five points with sources.', 'Toda segunda, pesquise o que nossos três concorrentes lançaram e me mande cinco pontos com fontes.'), _('Turn this webinar transcript into an article, a newsletter and four posts.', 'Transforme a transcrição deste webinar em um artigo, uma newsletter e quatro posts.'), _('Rewrite our proposal template for a hospital and list what we must confirm.', 'Reescreva nosso modelo de proposta para um hospital e liste o que precisamos confirmar.')],
    next: [N.automation, S.security],
  },
  {
    id: 'prototypes', run: 'game', ground: 'light', time: '11 min 49 s', cost: _('$1.43', 'US$ 1,43'), cache: '85%',
    title: _('Orkaro for prototypes and games', 'Orkaro para protótipos e jogos'), desc: _('Describe an idea and get a prototype you can open, click and play.', 'Descreva uma ideia e receba um protótipo que você abre, clica e joga.'),
    h1: _('Play the idea the same day', 'Jogue a ideia no mesmo dia'), p: _('Describe a screen, a tool or a game. Orkaro builds a version that runs and opens it in a preview beside the chat.', 'Descreva uma tela, uma ferramenta ou um jogo. O Orkaro cria uma versão que funciona e abre na prévia ao lado do chat.'),
    label: _('Recording: a platform game made by Orkaro', 'Gravação: um jogo de plataforma criado pelo Orkaro'),
    ask: _('Build a playable 2D platform game prototype: a character that runs and jumps, three platforms, coins to collect and a score on screen.', 'Crie um protótipo jogável de um jogo de plataforma 2D em HTML5 canvas: um personagem que corre e pula, três plataformas, moedas para coletar e um placar na tela.'),
    team: [_('Start', 'Início'), _('Game developer', 'Desenvolvedor de jogos'), _('Play', 'Jogar')],
    got: [_('A platform game that runs in the browser', 'Um jogo de plataforma que roda no navegador')],
    s1: [_('Small work gets a small team', 'Trabalho pequeno, time pequeno'), _('This request got one agent, not seven. The game came back in a single file, with ten coins to collect, a score and a restart key.', 'Este pedido recebeu um agente, não sete. O jogo voltou em um único arquivo, com dez moedas para coletar, um placar e uma tecla para reiniciar.'), null, ['ink', win('game', 970, 546, _('The platform game, with coins and a score', 'O jogo de plataforma, com moedas e placar'))]],
    t: [_('Keep changing it in the chat', 'Continue mudando pelo chat'), [
      [_('Preview beside the chat', 'Prévia ao lado do chat'), _('Switch between desktop, tablet and phone without leaving the page.', 'Alterne entre computador, tablet e celular sem sair da página.')],
      [_('One change at a time', 'Uma mudança por vez'), _('“Add a second level” changes the game you have. It does not start over.', '“Adicione uma segunda fase” muda o jogo que você já tem. Não começa do zero.')],
      [_('Files you can take', 'Arquivos que são seus'), _('Open the code, download it or push it to your repository.', 'Abra o código, baixe ou envie para o seu repositório.')]]],
    asks: [_('Create a drawing app with layers, an eraser and export to PNG.', 'Crie um app de desenho com camadas, borracha e exportação em PNG.'), _('Prototype a booking screen for a barber shop, first for phones.', 'Faça o protótipo de uma tela de agendamento para uma barbearia, primeiro para celular.'), _('Make a quiz about the solar system with ten questions and a final score.', 'Faça um quiz sobre o sistema solar com dez perguntas e pontuação final.')],
    next: [N.agents, S.sales],
  },
].map(solution);

/* ---------- resources ---------- */
const runRow = (id, name, ask, time, cost, href, flip) => `<article class="rr${flip ? ' rr--flip' : ''}">${vis(flip ? 'blue' : 'light', clip(id, name))}<div><h2>${name}</h2><blockquote>${ask}</blockquote><dl><div><dt>${_('Time', 'Tempo')}</dt><dd>${time}</dd></div><div><dt>${_('Cost', 'Custo')}</dt><dd>${cost}</dd></div></dl>${more(href, _('See the team and the result', 'Ver o time e o resultado'))}</div></article>`;
const tokens = [
  [_('Landing page', 'Landing page'), '5', '5 min 12 s', _('344,771', '344.771'), '71%', _('35,323', '35.323'), _('$1.13', 'US$ 1,13')],
  [_('Security report', 'Relatório de segurança'), '7', '7 min 1 s', _('331,570', '331.570'), '73%', _('22,574', '22.574'), _('$1.02', 'US$ 1,02')],
  [_('Platform game', 'Jogo de plataforma'), '3', '11 min 49 s', _('795,759', '795.759'), '85%', _('17,649', '17.649'), _('$1.43', 'US$ 1,43')],
  [_('Launch material', 'Material de lançamento'), '7', '5 min 8 s', _('949,480', '949.480'), '89%', _('20,611', '20.611'), _('$1.46', 'US$ 1,46')],
];
const tokenHead = [_('Run', 'Execução'), _('Steps', 'Etapas'), _('Time', 'Tempo'), _('Tokens in', 'Tokens de entrada'), _('From cache', 'Do cache'), _('Tokens out', 'Tokens de saída'), _('Estimated cost', 'Custo estimado')];
const yes = `<svg class="yes" viewBox="0 0 16 16" role="img" aria-label="${_('Yes', 'Sim')}"><path d="M3.500 8.500 6.500 11.500 12.500 5"/></svg>`, no = `<span class="no" role="img" aria-label="${_('No', 'Não')}"></span>`;
const custom = _('Set with you', 'Definido com você'), all = _('Unlimited', 'Ilimitados');

const posts = [
  {
    slug: 'meet-orkaro', ground: 'blue', art: () => `<svg class="post__m" aria-hidden="true"><use href="#mark"/></svg>`,
    title: _('Meet Orkaro', 'Conheça o Orkaro'), desc: _('Why we are building a place where one message puts a team of agents to work.', 'Por que estamos criando um lugar onde uma mensagem põe um time de agentes para trabalhar.'),
    body: `<p>${_('Asking one AI model for a finished piece of work has a limit you meet quickly. It writes, checks itself and tells you it is done, all in the same breath. People do not work that way. Someone writes, someone else designs, a third person builds, and a fourth finds what the others missed.', 'Pedir um trabalho completo a um único modelo de IA tem um limite que aparece rápido. Ele escreve, confere a si mesmo e diz que terminou, tudo de uma vez. Pessoas não trabalham assim. Alguém escreve, outra pessoa desenha, uma terceira constrói, e uma quarta encontra o que passou.')}</p>
      <p>${_('Orkaro starts from that idea. You describe the work in a chat. It plans the team, decides who can work at the same time and who has to wait, picks a model for each role, and runs everything on a canvas you can follow.', 'O Orkaro parte dessa ideia. Você descreve o trabalho em um chat. Ele planeja o time, decide quem pode trabalhar ao mesmo tempo e quem precisa esperar, escolhe um modelo para cada papel e executa tudo em um canvas que você acompanha.')}</p>
      <h2>${_('Use what you already have', 'Use o que você já tem')}</h2><p>${_('Orkaro works with the official command-line apps of plans such as Claude Code and Codex, with API keys, and with models that run on your own machine. You can mix them in the same workflow.', 'O Orkaro funciona com os aplicativos oficiais de planos como Claude Code e Codex, com chaves de API e com modelos que rodam na sua própria máquina. Você pode misturar tudo no mesmo fluxo.')}</p>
      <h2>${_('Your machine first', 'Primeiro, a sua máquina')}</h2><p>${_('It runs on your computer or server. Chats, projects and memory stay in one folder on your disk. Only what you send to the models and tools you connect leaves it.', 'Ele roda no seu computador ou servidor. Chats, projetos e memória ficam em uma pasta no seu disco. Só sai o que você envia aos modelos e às ferramentas que conectar.')}</p>
      <h2>${_('When', 'Quando')}</h2><p>${_('Soon. There is no date yet. Until then, the film on the home page and the four recorded runs show the product as it is today.', 'Em breve. Ainda não há data. Até lá, o filme da página inicial e as quatro execuções gravadas mostram o produto como ele é hoje.')}</p><p>${more('runs/', _('Watch the four runs', 'Ver as quatro execuções'))}</p>`,
  },
  {
    slug: 'four-runs', ground: 'ink', art: () => win('seccanvas', 1000, 640),
    title: _('Four runs, with time and cost', 'Quatro execuções, com tempo e custo'), desc: _('A landing page, a security report, a game and a launch kit: what each run used.', 'Uma landing page, um relatório de segurança, um jogo e um material de lançamento: o que cada execução usou.'),
    body: `<p>${_('We gave Orkaro four requests and recorded the results. Here are the numbers shown on the canvas at the end of each run.', 'Demos quatro pedidos ao Orkaro e gravamos os resultados. Aqui estão os números que o canvas mostra ao final de cada execução.')}</p>
      <div class="scroll" tabindex="0" role="region" aria-label="${_('Run figures', 'Números das execuções')}"><table class="grid-t"><thead><tr>${tokenHead.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${tokens.map(([a, ...r]) => `<tr><th scope="row">${a}</th>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <h2>${_('More agents did not mean more time', 'Mais agentes não significaram mais tempo')}</h2><p>${_('The launch kit had seven steps and took about five minutes. The game had three and took almost twelve. Writers can work side by side. A game written in one file cannot be split that way, so one agent did it from start to finish.', 'O material de lançamento teve sete etapas e levou cerca de cinco minutos. O jogo teve três e levou quase doze. Redatores podem trabalhar lado a lado. Um jogo em um único arquivo não se divide assim, então um agente fez tudo do começo ao fim.')}</p>
      <h2>${_('Most of what was read came from cache', 'A maior parte da leitura veio do cache')}</h2><p>${_('Between 71% and 89% of the input tokens had been read before in the same run. Providers charge less for those. The launch kit read almost three times as many tokens as the security report and cost 44 cents more.', 'Entre 71% e 89% dos tokens de entrada já tinham sido lidos antes na mesma execução. Os provedores cobram menos por eles. O material de lançamento leu quase três vezes mais tokens que o relatório de segurança e custou US$ 0,44 a mais.')}</p>
      <h2>${_('About the cost', 'Sobre o custo')}</h2><p>${_('It is an estimate from list prices. If you use a plan such as Claude Code or Codex, the work counts against that plan instead.', 'É uma estimativa a partir dos preços de tabela. Se você usa um plano como Claude Code ou Codex, o trabalho conta no limite desse plano.')}</p><p>${more('runs/', _('Watch the recordings', 'Ver as gravações'))}</p>`,
  },
  {
    slug: 'what-done-means', ground: 'light', art: () => ui.contract(),
    title: _('What done means', 'O que significa pronto'), desc: _('How Orkaro decides that work was delivered, and what it says when it cannot tell.', 'Como o Orkaro decide que o trabalho foi entregue, e o que ele diz quando não dá para saber.'),
    body: `<p>${_('A model that stops talking has not necessarily finished. It may have described a file it never wrote, or tests it never ran. So Orkaro does not take the word of the agent that did the work.', 'Um modelo que parou de falar não necessariamente terminou. Ele pode ter descrito um arquivo que nunca escreveu ou testes que nunca rodou. Por isso, o Orkaro não aceita a palavra do agente que fez o trabalho.')}</p>
      <h2>${_('Write it down first', 'Primeiro, escrever')}</h2><p>${_('When a request matters, the plan includes a delivery contract: a short list of what you will have in hand and what makes each item right. You see it before the run and can edit it.', 'Quando o pedido é importante, o plano inclui um contrato de entrega: uma lista curta do que você terá em mãos e do que torna cada item correto. Você vê antes da execução e pode editar.')}</p>
      <h2>${_('Check with someone else', 'Conferir com outro agente')}</h2><p>${_('At the end, another agent goes through the list. It can read the files, open web pages, recompute numbers and use the app in a browser. What the other agents said counts as a claim to be tested.', 'No fim, outro agente percorre a lista. Ele pode ler os arquivos, abrir páginas, recalcular números e usar o app em um navegador. O que os outros agentes disseram conta como uma afirmação a ser testada.')}</p>
      <h2>${_('Say when you do not know', 'Dizer quando não se sabe')}</h2><p>${_('Some things cannot be checked from where Orkaro runs. Those items are marked as not verified. They do not fail the run, and they do not pass as approved either. You know what to look at yourself.', 'Algumas coisas não podem ser conferidas de onde o Orkaro roda. Esses itens ficam marcados como não verificados. Eles não reprovam a execução e também não passam como aprovados. Você sabe o que precisa olhar.')}</p><p>${more('product/delivery/', _('See how each kind of work is proved', 'Ver como cada tipo de trabalho é provado'))}</p>`,
  },
];
const date = `<time datetime="2026-12-23">${_('December 23, 2026', '23 de dezembro de 2026')}</time>`;
export const postCards = () => `<div class="posts">${posts.map((p) => `<a class="post" href="@/blog/${p.slug}/">${vis(p.ground, p.art())}<h3>${p.title}</h3><p>${p.desc}</p>${date}</a>`).join('')}</div>`;

const resources = [
  {
    path: 'runs/', title: _('Real runs', 'Execuções reais'), desc: _('Four recorded runs of Orkaro, with the request, the time, the tokens and the estimated cost.', 'Quatro execuções gravadas do Orkaro, com o pedido, o tempo, os tokens e o custo estimado.'),
    body: `<section class="top"><div class="wrap"><div class="top__t"><h1>${_('Four real runs, start to finish', 'Quatro execuções reais, do pedido à entrega')}</h1><div><p>${_('Each clip shows the product after the run. The requests were made in Portuguese, so the results are too.', 'Cada clipe mostra o produto depois da execução, com o tempo e o custo estimado dos modelos.')}</p></div></div>
      ${runRow('site', _('Website', 'Site'), _('Create a landing page for Lumen, a specialty coffee shop.', 'Crie a landing page da Lumen, uma cafeteria de cafés especiais.'), '5 min 12 s', _('$1.13', 'US$ 1,13'), 'solutions/software/')}
      ${runRow('security', _('Security report', 'Relatório de segurança'), _('Survey the attack surface of example.com and write a findings report.', 'Faça um levantamento de superfície de ataque de example.com e escreva um relatório.'), '7 min 1 s', _('$1.02', 'US$ 1,02'), 'solutions/security/', 1)}
      ${runRow('game', _('Game prototype', 'Protótipo de jogo'), _('Build a playable 2D platform game prototype.', 'Crie um protótipo jogável de um jogo de plataforma 2D.'), '11 min 49 s', _('$1.43', 'US$ 1,43'), 'solutions/prototypes/')}
      ${runRow('sales', _('Sales kit', 'Material comercial'), _('Prepare the launch material for a small-business CRM.', 'Monte o material de lançamento de um CRM para pequenas empresas.'), '5 min 8 s', _('$1.46', 'US$ 1,46'), 'solutions/sales/', 1)}
    </div></section>` + table(_('The numbers side by side', 'Os números lado a lado'), _('As shown on the canvas when each run ended. Cost is an estimate from the providers’ list prices.', 'Como o canvas mostrou ao final de cada execução. O custo é uma estimativa pelos preços de tabela dos provedores.'), tokenHead, tokens, 'mist') + next([N.agents, N.pricing]) + close(),
  },
  {
    path: 'self-host/', title: _('Self-hosting', 'Orkaro na sua máquina'), desc: _('Run Orkaro on your computer or server, with Docker. Your data stays on your disk.', 'Rode o Orkaro no seu computador ou servidor, com Docker. Seus dados ficam no seu disco.'),
    body: top(_('Your machine, your data, your keys', 'Sua máquina, seus dados, suas chaves'), _('Orkaro runs on your computer or your own server. What leaves is what you send to the models and tools you connect.', 'O Orkaro roda no seu computador ou no seu servidor. Só sai o que você envia aos modelos e às ferramentas que conectar.'), vis('ink', `<div class="ui ui--dark ui--code ui--big"><pre class="code"><b>$</b> docker compose up -d --build\n<i>✓</i> orkaro_data\n<i>✓</i> http://localhost:8787\n<b>$</b> <span class="caret"></span></pre></div>`, 'vis--hero vis--ui'))
      + trio(_('What you need', 'O que você precisa'), [
        [_('Docker', 'Docker'), _('On macOS, Windows or Linux. One command builds Orkaro and starts it.', 'No macOS, Windows ou Linux. Um comando monta o Orkaro e o inicia.')],
        [_('A model', 'Um modelo'), _('A plan such as Claude Code or Codex, an API key, or a local model with Ollama. A simulated model lets you look around first.', 'Um plano como Claude Code ou Codex, uma chave de API ou um modelo local com Ollama. Um modelo simulado permite conhecer antes.')],
        [_('Nothing else', 'Mais nada'), _('There is no separate database to install. Everything lives in one Docker volume.', 'Não há banco de dados separado para instalar. Tudo fica em um volume do Docker.')],
      ])
      + table(_('What stays and what leaves', 'O que fica e o que sai'), _('With a local model and no outside tools, your work never leaves. Orkaro only asks orkaro.com if there is a new version, and says nothing about you.', 'Com um modelo local e sem ferramentas externas, seu trabalho não sai. O Orkaro só pergunta ao orkaro.com se há versão nova, sem dizer nada sobre você.'), [_('Data', 'Dado'), _('Where it goes', 'Para onde vai')], [
        [_('Chats, projects, memory', 'Chats, projetos, memória'), _('Stay in the data volume', 'Ficam no volume de dados')],
        [_('API keys and tokens', 'Chaves de API e tokens'), _('Stay, encrypted with AES-256-GCM, and never go back to the browser', 'Ficam, criptografados com AES-256-GCM, e nunca voltam para o navegador')],
        [_('Prompts and the files agents read', 'Pedidos e arquivos lidos pelos agentes'), _('Go to the model you chose for that agent', 'Vão para o modelo que você escolheu para aquele agente')],
        [_('Actions in other systems', 'Ações em outros sistemas'), _('Go to the tools you connected, after the rules you set', 'Vão para as ferramentas que você conectou, conforme as suas regras')],
      ], 'mist')
      + split(_('Backup in one command', 'Backup em um comando'), _('One file holds the database, the runs, the projects and the encryption key. Another command puts it all back.', 'Um arquivo guarda o banco de dados, as execuções, os projetos e a chave de criptografia. Outro comando coloca tudo de volta.'), [_('Orkaro can keep running meanwhile', 'O Orkaro pode continuar rodando enquanto isso'), _('Keep the file private, because it holds your keys', 'Guarde o arquivo em segredo, porque ele contém suas chaves')], vis('blue', `<div class="ui ui--dark ui--code"><pre class="code"><b>$</b> docker compose exec orkaro \\\n  node server/src/admin.ts backup \\\n  /data/backups/orkaro.tgz</pre></div>`))
      + trio(_('For the people who keep it running', 'Para quem cuida do servidor'), [
        [_('Traces', 'Rastros'), _('See when each model and tool call ran. Send it all to your OpenTelemetry collector.', 'Veja quando cada chamada de modelo e ferramenta rodou. Envie tudo para o seu coletor OpenTelemetry.')],
        [_('Remote access', 'Acesso remoto'), _('Reach Orkaro from another network through a tunnel, and approve steps on your phone.', 'Acesse o Orkaro de outra rede por um túnel e aprove etapas pelo celular.')],
        [_('License', 'Licença'), _('Orkaro is proprietary software. The Community plan is free to use. Building it into your product takes a commercial license.', 'O Orkaro é um software proprietário. O plano Community é gratuito. Para incluí-lo no seu produto, é preciso uma licença comercial.')],
      ], 'dark') + next([N.pricing, N.control]) + close(),
  },
  {
    path: 'pricing/', title: _('Pricing', 'Preços'), desc: _('Planned prices for Orkaro in the cloud and on your own server, with free plans in both.', 'Preços previstos do Orkaro na nuvem e no seu servidor, com plano grátis nos dois.'), cls: 'p-pricing',
    body: partial('pricing').replace('<h2>', '<h1>').replace('</h2>', '</h1>')
      + table(_('Compare the plans', 'Compare os planos'), _('Planned limits, which may change before launch.', 'Limites previstos, que podem mudar até o lançamento.'), [_('Feature', 'Recurso'), 'Free', 'Pro', 'Team', 'Enterprise', 'Self-host'], [
        [_('Projects', 'Projetos'), '3', all, all, all, all],
        [_('Runs at the same time', 'Execuções ao mesmo tempo'), '1', '3', '10', custom, _('Up to your machine', 'Depende da sua máquina')],
        [_('Your own API keys', 'Suas chaves de API'), yes, yes, yes, yes, yes],
        [_('Plans such as Claude Code', 'Planos como Claude Code'), no, no, no, no, yes],
        [_('Local models', 'Modelos locais'), no, no, no, no, yes],
        [_('Schedules, events and webhooks', 'Agendamentos, eventos e webhooks'), no, yes, yes, yes, yes],
        [_('API and command line', 'API e linha de comando'), no, yes, yes, yes, yes],
        [_('Roles and shared budgets', 'Papéis e orçamentos da equipe'), no, no, yes, yes, yes],
        [_('A server only for you', 'Servidor só seu'), no, no, no, yes, yes],
        [_('Priority support', 'Suporte prioritário'), no, no, no, yes, _('Business plan', 'Plano Business')],
      ], 'cmp') + partial('faq') + close(),
  },
  {
    path: 'blog/', title: 'Blog', desc: _('News and notes from the making of Orkaro.', 'Novidades e notas de quem está criando o Orkaro.'),
    body: `<section class="top"><div class="wrap"><div class="top__t"><h1>Blog</h1><div><p>${_('News and notes from the making of Orkaro.', 'Novidades e notas de quem está criando o Orkaro.')}</p></div></div>${postCards().replace(/h3>/g, 'h2>')}</div></section>` + close(),
  },
  ...posts.map((p, i) => ({
    path: `blog/${p.slug}/`, title: p.title, desc: p.desc,
    body: `<article class="read"><header class="wrap read__h"><a class="back" href="@/blog/">Blog</a><h1>${p.title}</h1><p>${p.desc}</p>${date}</header><div class="wrap">${vis(p.ground, p.art(), 'vis--post')}</div><div class="prose">${p.body}</div></article>`
      + next([1, 2].map((d) => posts[(i + d) % 3]).map((q) => [`blog/${q.slug}/`, q.title, q.desc])) + close(),
  })),
];

/* ---------- download, once a version is published ---------- */
const term = (lines) => vis('ink', `<div class="ui ui--dark ui--code"><pre class="code">${lines}</pre></div>`);
const download = () => ({
  path: 'download/', title: _('Download Orkaro', 'Baixar o Orkaro'), desc: _(`Orkaro ${release.version} for macOS, Windows and Linux, with Docker.`, `Orkaro ${release.version} para macOS, Windows e Linux, com Docker.`),
  body: `<section class="top"><div class="wrap"><div class="top__t"><h1>${_('Download Orkaro', 'Baixar o Orkaro')}</h1><div>
    <p>${_('The free Community plan, complete. The same file works on macOS, Windows and Linux.', 'O plano Community, gratuito e completo. O mesmo arquivo serve para macOS, Windows e Linux.')}</p>
    <div class="row"><a class="btn btn--blue" href="${release.href}" download>${_('Download', 'Baixar')} ${release.version}</a><a class="btn btn--line" href="https://docs.docker.com/get-docker/">${_('Get Docker', 'Instalar o Docker')}</a></div>
    <p class="dl__f">.zip, ${release.mb} MB, <time datetime="${release.date}">${release.date}</time></p></div></div></div></section>`
    + split(_('Install', 'Instalar'), _('Unpack the file, open a terminal in the orkaro folder and start it. The first time takes a few minutes.', 'Descompacte o arquivo, abra um terminal na pasta orkaro e inicie. A primeira vez leva alguns minutos.'), [_('Open http://localhost:8787', 'Abra http://localhost:8787'), _('Create your account. The log has the code it asks for', 'Crie sua conta. O log tem o código que ela pede')], term('<b>$</b> docker compose up -d --build\n<b>$</b> docker compose logs orkaro'))
    + split(_('Update', 'Atualizar'), _('Orkaro tells you when there is a new version. On macOS and Linux, one command checks its signature, installs it, and brings yours back if the new one does not start.', 'O Orkaro avisa quando há uma versão nova. No macOS e no Linux, um comando confere a assinatura, instala e traz a sua de volta se a nova não iniciar.'), [_('On Windows, unpack the new file over the folder and start it again. The signature is not checked there.', 'No Windows, descompacte o arquivo novo sobre a pasta e inicie de novo. Nesse caso, a assinatura não é conferida.')], term('<b>$</b> ./update.sh'), 'mist')
    + `<section class="sec"><div class="wrap dl"><div><h2>${_('In this version', 'Nesta versão')}</h2><ul class="ticks" lang="en">${release.notes.map((n) => `<li>${n}</li>`).join('')}</ul></div>
    <div><h2>${_('Check the file', 'Conferir o arquivo')}</h2><p>${_('Its SHA-256 should be:', 'O SHA-256 dele deve ser:')}</p><code class="dl__s">${release.sha256}</code><p>macOS, Linux: <code>shasum -a 256 ${release.file}</code></p><p>Windows: <code>Get-FileHash ${release.file}</code></p></div></div></section>`
    + next([N.host, N.pricing]),
});

export const pages = [
  ...(release ? [download()] : []),...product, ...solutions, ...resources];
