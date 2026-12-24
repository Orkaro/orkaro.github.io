const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const swap = (fn) => { if (document.startViewTransition && !still.matches) document.startViewTransition(fn).ready.catch(() => {}); else fn(); };

const film = $('#film'), theatre = $('#theatre');
let userPaused = still.matches;
if (film) {
/* Film: starts muted on load, opens through the logo, stops when out of view. */
const box = $('.film'), pic = $('.film__pic'), pause = $('.film__pause');
if (still.matches) { film.autoplay = false; film.pause(); }
else {
  if (scrollY < innerHeight / 2) {
    pic.classList.add('through');
    pic.addEventListener('animationend', () => pic.classList.remove('through'), { once: true });
  }
}
const label = () => {
  box.classList.toggle('paused', film.paused);
  pause.setAttribute('aria-label', film.paused ? pause.dataset.play : pause.dataset.pause);
};
film.addEventListener('play', label); film.addEventListener('pause', label); label();
film.addEventListener('timeupdate', () => box.style.setProperty('--t', film.currentTime / (film.duration || 90)));
pause.addEventListener('click', () => { userPaused = !film.paused; film.paused ? film.play() : film.pause(); });

/* Theatre: the same film element moves into a dialog, so nothing is downloaded twice. */
const captions = (mode) => { if (film.textTracks[0]) film.textTracks[0].mode = mode; };
const home = document.createComment('film');
const watch = () => {
  if (theatre.open) return;
  film.muted = false; film.loop = false; film.currentTime = 0;
  swap(() => {
    film.replaceWith(home); theatre.prepend(film);
    film.controls = true; captions('showing');
    theatre.showModal();
    film.play().catch(() => { film.muted = true; film.play().catch(() => {}); });
  });
};
$$('[data-theatre]').forEach((b) => b.addEventListener('click', watch));
/* Links to /#film open the theatre from any page. */
const fromHash = () => { if (location.hash === '#film') { history.replaceState(null, '', location.pathname); watch(); } };
addEventListener('hashchange', fromHash); fromHash();
theatre.addEventListener('close', () => {
  film.pause(); film.controls = false; film.muted = true; film.loop = true; captions('disabled');
  home.replaceWith(film);
  if (!userPaused && box.getBoundingClientRect().bottom > 0) film.play().catch(() => {});
});
}

/* Videos play only on screen. */
const seen = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting: on }) => {
  if (v === film && theatre.open) return;
  if (!on) v.pause();
  else if (v === film ? !userPaused && !theatre.open : !still.matches) v.play().catch(() => {});
}), { threshold: 0.15 });
if (film) seen.observe(film);
$$('.frame video, .win video').forEach((v) => { seen.observe(v); if (still.matches) v.controls = true; });

/* Tabs, with arrow keys. */
const tabs = $$('[role=tab]');
const choose = (t) => swap(() => tabs.forEach((x) => {
  const on = x === t;
  x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
  $('#' + x.getAttribute('aria-controls')).hidden = !on;
}));
tabs.forEach((t, i) => {
  t.addEventListener('click', () => choose(t));
  t.addEventListener('keydown', (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const n = tabs[(to + tabs.length) % tabs.length];
    choose(n); n.focus();
  });
});

/* Header: panels open on hover or click, and share one box that changes height. */
const mega = $('#mega'), bar = $('.bar'), openers = $$('.nav > button');
let timer;
const show = (btn) => {
  clearTimeout(timer);
  openers.forEach((b) => { const on = b === btn; b.setAttribute('aria-expanded', on); $('#' + b.getAttribute('aria-controls')).classList.toggle('on', on); });
  if (btn) mega.style.setProperty('--h', $('#' + btn.getAttribute('aria-controls')).offsetHeight + 'px');
  mega.classList.toggle('open', !!btn);
};
openers.forEach((b) => {
  b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); timer = setTimeout(() => show(b), mega.classList.contains('open') ? 60 : 110); } });
  b.addEventListener('click', (e) => show(b.getAttribute('aria-expanded') === 'true' && e.detail === 0 ? null : b));
});
$$('.nav > a').forEach((a) => a.addEventListener('pointerenter', () => { clearTimeout(timer); timer = setTimeout(show, 110); }));
bar.addEventListener('pointerleave', () => { clearTimeout(timer); timer = setTimeout(show, 180); });
bar.addEventListener('focusout', (e) => { if (e.relatedTarget && !bar.contains(e.relatedTarget)) show(); });
bar.addEventListener('keydown', (e) => { if (e.key === 'Escape') { const b = openers.find((x) => x.getAttribute('aria-expanded') === 'true'); show(); b?.focus(); } });
$$('.mega a').forEach((a) => a.addEventListener('click', () => show()));
document.addEventListener('pointerdown', (e) => { if (!bar.contains(e.target)) show(); });
$$('.menu a').forEach((a) => a.addEventListener('click', () => $('#menu').hidePopover()));

/* On the home page the bar is black over the film and white after it. */
const hero = $('.hero');
if (hero) new IntersectionObserver(([e]) => document.body.classList.toggle('past', !e.isIntersecting), { rootMargin: '-68px 0px 0px' }).observe(hero);

/* Browsers without scroll-driven animations get the same story from one number. */
if ($('.how') && !CSS.supports('animation-timeline: view()') && !still.matches) {
  const how = $('.how'), pin = $('.how__pin');
  const tick = () => pin.style.setProperty('--p', Math.min(1, Math.max(0, -how.getBoundingClientRect().top / (how.offsetHeight - innerHeight))));
  addEventListener('scroll', tick, { passive: true }); tick();
}

/* The sea behind the last section: one small fragment shader, only while visible. */
const sea = $('#sea'), gl = sea?.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
if (gl) {
  const frag = `precision mediump float;uniform vec2 r;uniform float t;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  void main(){vec2 u=gl_FragCoord.xy/r;vec2 p=vec2((u.x-.5)*r.x/r.y,u.y);float d=1.35-u.y;
    vec2 q=vec2(p.x*2.2/d,1./d*3.2)+vec2(t*.05,-t*.09);
    q+=.55*vec2(n(q*1.3+t*.11),n(q*1.3+7.-t*.09));
    float w=n(q*vec2(1.6,3.4));float c=pow(1.-abs(2.*w-1.),7.);float c2=pow(1.-abs(2.*n(q*vec2(3.1,6.)+3.)-1.),9.);
    vec3 a=mix(vec3(.02,.024,.036),vec3(.07,.38,1.),smoothstep(-.05,.95,u.y+.22*(w-.5)));
    a+=vec3(.49,.75,1.)*(c*.42+c2*.2)*smoothstep(.12,1.,u.y)*(.35+.65*smoothstep(.1,.75,u.x));
    gl_FragColor=vec4(a+(h(gl_FragCoord.xy)-.5)/200.,1.);}`;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) sea.remove();
  else {
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(prog, 'a'), 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r'), uT = gl.getUniformLocation(prog, 't');
    let raf = 0;
    const draw = (ms) => {
      gl.viewport(0, 0, sea.width, sea.height); gl.uniform2f(uR, sea.width, sea.height); gl.uniform1f(uT, still.matches ? 8 : ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = still.matches ? 0 : requestAnimationFrame(draw);
    };
    new ResizeObserver(() => { sea.width = Math.min(1440, sea.clientWidth); sea.height = sea.clientHeight * sea.width / sea.clientWidth; if (still.matches) draw(0); }).observe(sea);
    new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) raf = requestAnimationFrame(draw); }).observe(sea);
  }
}
