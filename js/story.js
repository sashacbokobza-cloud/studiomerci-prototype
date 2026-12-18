// studiomerci — storyscrolling, scène 1 « De rien »
// Le dialogue se modifie dans SCRIPT ; le rythme dans TIMING. La 3D est dans js/scene3d.js.

// kind : text | cut (découpe animée). A = visiteur (à droite, sans « … »), B = studiomerci (à gauche).
// Les répliques B qui se suivent apparaissent ensemble, après un seul « … ».
const SCRIPT = [
  { who: 'B', kind: 'text', text: 'De rien' },
  { who: 'A', kind: 'text', text: 'Je suis bien chez Studiomerci ?' },
  { who: 'B', kind: 'text', text: 'Affirmatif' },
  { who: 'B', kind: 'cut', key: 'gant', alt: 'Un gant de ménage rouge lève la main : « Présent ! »' },
  { who: 'A', kind: 'text', text: 'On cherche des créatifs pour faire notre nouveau logo' },
  { who: 'B', kind: 'cut', key: 'raquette', alt: 'Une raquette de ping-pong rouge qui tourne, une balle orange rebondit dessus' },
  { who: 'B', kind: 'text', text: 'Pas de souci, c’est quoi le brief ?' },
  { who: 'A', kind: 'text', text: 'Un truc dynamique et innovant, mais qui reste quand même très traditionnel pour rassurer nos clients' },
  { who: 'B', kind: 'text', text: 'Let’s go' },
  { who: 'B', kind: 'cut', key: 'banane', alt: 'Une banane à moitié épluchée danse, ses lanières de peau battant l’air' },
  { who: 'A', kind: 'text', text: 'Mais vous travaillez toujours à la mano ?' },
  { who: 'B', kind: 'text', text: 'On adore nos outils' },
  { who: 'B', kind: 'cut', key: 'ventouse', alt: 'Une ventouse rouge s’enfonce et oscille : « GO! »' },
  { who: 'A', kind: 'text', text: 'C’est qu’on cherche des DA modernes… qui travaillent avec l’IA' },
  { who: 'B', kind: 'text', text: 'Qui peut le plus peut le moins !' }
];

// Planches d'images des découpes (assets/decoupe_*.webp) et hauteur d'affichage dans le chat
const DECOUPES = {
  gant:     { frames: 96, cols: 8,  rows: 12, fps: 8.2121,  aspect: 1.5597, hauteur: 190 },
  raquette: { frames: 48, cols: 8,  rows: 6,  fps: 25.5319, aspect: 1.2959, hauteur: 190 },
  banane:   { frames: 42, cols: 7,  rows: 6,  fps: 16.1538, aspect: 1.0244, hauteur: 230 },
  ventouse: { frames: 33, cols: 11, rows: 3,  fps: 15.942,  aspect: 0.307,  hauteur: 260 }
};

// Part du scroll total (0..1) consacrée à chaque phase
const TIMING = {
  heroEnd: 0.04,      // 0 → 4 % : le grand « De rien » glisse à sa place dans le chat
  chatEnd: 0.48,      // 4 → 48 % : la conversation, un palier de scroll par étape
  sceneStart: 0.50,   // 50 → 100 % : le chat bascule, la scène 3D prend le relais
  headerShrinkPx: 240 // le bandeau rétrécit sur les 240 premiers pixels
};

const $ = (id) => document.getElementById(id);
const track = $('track'), stage = $('stage'), header = $('header'), logo = $('logo');
const hero = $('hero'), heroWrap = $('heroWrap'), chat = $('chat'), chatWrap = $('chatWrap');
const world = $('world'), white = $('white'), hint = $('hint');
const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => mq.matches;
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---- paliers : B affiche « … » puis texte et image ensemble ; A attend un palier vide avant de répondre ----
const timeline = []; let k = 1;
SCRIPT.forEach((m, i) => {
  if (i === 0) { timeline.push({ dotsAt: 0, at: 0 }); return; }
  const prev = SCRIPT[i - 1];
  if (m.who === 'B') {
    if (prev.who === 'B') { const p = timeline[i - 1]; timeline.push({ dotsAt: p.at, at: p.at }); }
    else { timeline.push({ dotsAt: k, at: k + 1 }); k += 2; }
  } else { k += 1; timeline.push({ dotsAt: k, at: k }); k += 1; }
});
const totalStages = k;

// ---- construction du chat ----
const decoupe = (m) => {
  const d = DECOUPES[m.key];
  const box = document.createElement('div');
  box.className = 'cut pop'; box.setAttribute('role', 'img'); box.setAttribute('aria-label', m.alt);
  box.style.height = `min(${d.hauteur}px, ${Math.round(d.hauteur / 8)}vh)`;
  box.style.aspectRatio = d.aspect;
  const y = document.createElement('div');
  y.className = 'cut-y';
  y.style.height = d.rows * 100 + '%';
  y.style.animation = `smY ${(d.frames / d.fps).toFixed(4)}s steps(${d.rows}) infinite`;
  const x = document.createElement('div');
  x.className = 'cut-x';
  x.style.width = d.cols * 100 + '%';
  x.style.backgroundImage = `url(assets/decoupe_${m.key}.webp)`;
  x.style.animation = `smX ${(d.cols / d.fps).toFixed(4)}s steps(${d.cols}) infinite`;
  y.appendChild(x); box.appendChild(y);
  return box;
};
const rows = SCRIPT.map((m, i) => {
  const row = document.createElement('div');
  row.className = 'row' + (m.who === 'A' ? ' a' : '');
  row.hidden = true;
  const dots = document.createElement('div');
  dots.className = 'dots pop'; dots.setAttribute('aria-label', 'En train d’écrire');
  dots.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
  let body;
  if (m.kind === 'text') { body = document.createElement('p'); body.className = 'msg pop'; body.textContent = m.text; }
  else body = decoupe(m);
  row.append(dots, body);
  chat.appendChild(row);
  return { row, dots, body, m, tl: timeline[i] };
});
const firstMsg = rows[0].body; // cible du grand « De rien »
rows[0].row.hidden = false; rows[0].dots.hidden = true; rows[0].row.style.opacity = 0;

// ---- scène 3D (chargée à part : si elle échoue, le chat fonctionne quand même) ----
let scene = null;
import('./scene3d.js')
  .then((mod) => mod.createScene(world))
  .then((s) => { scene = s; scene.setReduced(reduced()); render(); })
  .catch((err) => { console.warn('Scène 3D indisponible :', err); $('nogl').hidden = false; });

// ---- état ----
let stageIdx = -1, targetU = 0, targetV = 0, u = 0, v = 0, raf = 0, chatShift = 0;

// Le fil remonte pour que la dernière réplique soit toujours au milieu de l'écran
const recentrer = () => {
  const visibles = rows.filter((r) => !r.row.hidden);
  const last = visibles[visibles.length - 1].row;
  let y = last.offsetHeight / 2;                       // position du milieu de la réplique dans la zone du chat
  for (let el = last; el && el !== chatWrap; el = el.offsetParent) y += el.offsetTop;
  chatShift = Math.round(y - chatWrap.clientHeight / 2);
};

const applyStage = (s) => {
  if (s === stageIdx) return; stageIdx = s;
  rows.forEach((r, i) => {
    if (i === 0) return;
    const visible = s >= r.tl.dotsAt, done = s >= r.tl.at;
    r.row.hidden = !visible;
    r.dots.hidden = !(visible && !done);
    r.body.hidden = !done;
  });
  recentrer();
  render();
};

const onScroll = () => {
  const r = track.getBoundingClientRect();
  const span = Math.max(1, r.height - window.innerHeight);
  const p = Math.min(1, Math.max(0, -r.top / span));
  let s = 0;
  for (let j = 1; j < totalStages; j++) if (p >= TIMING.heroEnd + ((j - 1) / (totalStages - 1)) * (TIMING.chatEnd - TIMING.heroEnd)) s = j;
  applyStage(s);
  const shrink = Math.min(1, Math.max(0, -r.top / TIMING.headerShrinkPx));
  header.style.height = Math.round(128 - 56 * shrink) + 'px';
  logo.style.height = Math.round(64 - 32 * shrink) + 'px';
  targetU = Math.min(1, p / TIMING.heroEnd);
  targetV = Math.min(1, Math.max(0, (p - TIMING.sceneStart) / (1 - TIMING.sceneStart)));
  kick();
};

const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
// Interpolation : tout suit le scroll avec un léger amorti
const tick = () => {
  raf = 0;
  const lerp = (cur, tgt, f) => { if (reduced()) return tgt; const n = cur + (tgt - cur) * f; return Math.abs(tgt - n) < 0.0008 ? tgt : n; };
  u = lerp(u, targetU, 0.1); v = lerp(v, targetV, 0.08);
  render();
  if (u !== targetU || v !== targetV) kick();
};

function render() {
  // trajet du « De rien » : du centre de l'écran vers le premier message
  const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const arrived = u >= 0.999;
  if (!arrived) {
    const br = stage.getBoundingClientRect(), dr = firstMsg.getBoundingClientRect();
    const fs0 = parseFloat(getComputedStyle(hero).fontSize), fs1 = parseFloat(getComputedStyle(firstMsg).fontSize);
    const cx0 = hero.offsetLeft + hero.offsetWidth / 2, cy0 = hero.offsetTop + hero.offsetHeight / 2;
    const cx1 = dr.left - br.left + dr.width / 2, cy1 = dr.top - br.top + dr.height / 2;
    hero.style.transform = `translate(${(cx1 - cx0) * e}px, ${(cy1 - cy0) * e}px) scale(${1 + (fs1 / fs0 - 1) * e})`;
    hero.style.letterSpacing = (-0.03 + 0.02 * e) + 'em';
  }
  heroWrap.style.opacity = arrived ? 0 : 1;
  rows[0].row.style.opacity = arrived ? 1 : 0;
  hint.style.opacity = u < 0.02 ? 1 : 0;
  // passage à la 3D : le chat bascule vers l'arrière et s'efface, la scène apparaît
  const fold = ss(0, 0.1, v);
  chat.style.transform = `translateY(${-chatShift}px) rotateX(${fold * 70}deg)`;
  chatWrap.style.opacity = 1 - fold;
  chatWrap.style.visibility = fold > 0.999 ? 'hidden' : 'visible';
  world.style.opacity = ss(0.01, 0.1, v);
  white.style.opacity = ss(0.95, 1, v);   // à la fin : page blanche avec le logo = le site
  if (scene) { scene.setRunning(v > 0.001); scene.setProgress(ss(0.04, 1, v)); }
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', () => { stageIdx = -1; onScroll(); });
window.addEventListener('mousemove', (ev) => {
  if (!scene || reduced()) return;
  scene.setPointer((ev.clientX / window.innerWidth) * 2 - 1, (ev.clientY / window.innerHeight) * 2 - 1);
});
mq.addEventListener('change', () => { if (scene) scene.setReduced(reduced()); stageIdx = -1; onScroll(); });
onScroll();
