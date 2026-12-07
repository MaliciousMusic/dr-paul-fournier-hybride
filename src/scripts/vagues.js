// ===== vagues.js : les courbes de niveau devenues des nappes de lumière (décembre 2026) =====
// À la place du relevé topographique figé : un seul fond animé, fixe, derrière toute la page (les cartes se posent dessus). Des nappes
// à halo qui montent du bas de l'écran, comme la lueur de « choisi » de FRAMEWORK (D8), et par-dessus, des lignes de niveau qui suivent la même
// houle : le motif de Paul, en mouvement lent. Couleurs lues dans le thème (--vague-1, --vague-2, --vague-ligne, --vague-mode).
// Économe : une image sur deux (30 i/s), seulement les canevas visibles, rien quand l'onglet est caché ; mouvement réduit : une image fixe.
const VAGUES = new Map();
const calme = matchMedia('(prefers-reduced-motion: reduce)');
let boucle = 0, dernier = 0;

const bruit = (x, s) => (Math.sin(x + s) + 0.6 * Math.sin(1.618 * x + 2.1 * s) + 0.35 * Math.sin(2.718 * x + 3.7 * s)) / 1.95;
// une graine stable par canevas : chaque bloc a sa propre houle, la même à chaque visite
const graine = (txt) => { let h = 7; for (const c of txt) h = (h * 31 + c.charCodeAt(0)) % 9973; return h / 97; };

function rgb(el, v) {
  const i = document.createElement('i'); i.style.cssText = `display:none;color:var(${v})`; el.parentElement.appendChild(i);
  const c = getComputedStyle(i).color; i.remove();
  const m = c.match(/[\d.]+/g) || [0, 0, 0, 1];
  return [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]];
}
function couleurs(st) {
  const cs = getComputedStyle(st.el);
  st.k = { a: rgb(st.el, '--vague-1'), b: rgb(st.el, '--vague-2'), l: rgb(st.el, '--vague-ligne') };
  st.mode = cs.getPropertyValue('--vague-mode').trim() || 'source-over';
}
function taille(st) {
  const r = st.el.getBoundingClientRect(), d = r.width * r.height > 400000 ? 1 : Math.min(devicePixelRatio || 1, 1.5);   // plein écran : 1 px par px, c'est flou de toute façon
  st.w = r.width; st.h = r.height; st.d = d;
  st.el.width = Math.max(1, Math.round(r.width * d)); st.el.height = Math.max(1, Math.round(r.height * d));
}

function dessine(st, t) {
  const { w, h, d, k, s } = st, c = st.cx; if (!w || !h || !k) return;
  c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
  c.globalCompositeOperation = st.mode;
  const T = t / 1000, A = Math.min(46, h * 0.07) + 8, haut = h * 0.62;
  // la houle : une même surface, lue à des hauteurs différentes pour les nappes et pour les lignes
  const y = (x, base, i) => {
    const u = x / Math.max(w, 1);
    return h - base - A * (0.6 * Math.sin(u * 5.2 + T * 0.32 + s + i * 0.9) + 0.4 * Math.sin(u * 11.3 - T * 0.45 + s * 1.7 + i * 0.4) + 0.3 * bruit(u * 3 + T * 0.18, s + i));
  };
  // trois nappes à halo (floutées), de la plus haute et pâle à la plus basse et dense
  c.filter = `blur(${Math.max(6, haut * 0.05).toFixed(0)}px)`;
  for (let i = 0; i < 3; i++) {
    const base = haut * (0.5 - i * 0.14), col = i === 2 ? k.a : k.b, al = [0.35, 0.55, 0.85][i] * col[3];
    c.beginPath(); c.moveTo(0, h);
    for (let x = 0; x <= w + 8; x += 8) c.lineTo(x, y(x, base, i));
    c.lineTo(w, h); c.closePath();
    const g = c.createLinearGradient(0, h - base - A * 1.4, 0, h);
    g.addColorStop(0, `rgba(${col[0]},${col[1]},${col[2]},0)`);
    g.addColorStop(0.35, `rgba(${col[0]},${col[1]},${col[2]},${(al * 0.6).toFixed(3)})`);
    g.addColorStop(1, `rgba(${col[0]},${col[1]},${col[2]},${al.toFixed(3)})`);
    c.fillStyle = g; c.fill();
  }
  c.filter = 'none';
  // les lignes de niveau : fines, plus nettes en bas, qui s'effacent vers le haut
  const n = Math.max(6, Math.round(h / 30)), l = k.l;
  c.lineWidth = 1;
  for (let j = 0; j < n; j++) {
    const base = (j + 0.5) * (h / n) * 1.1 - A, f = 1 - j / n;
    c.strokeStyle = `rgba(${l[0]},${l[1]},${l[2]},${(l[3] * (0.25 + 0.75 * f)).toFixed(3)})`;
    c.beginPath();
    for (let x = 0; x <= w + 10; x += 10) { const yy = y(x, base, j * 0.35); x ? c.lineTo(x, yy) : c.moveTo(x, yy); }
    c.stroke();
  }
}

function tic(t) {
  boucle = 0;
  if (document.hidden) return;
  if (t - dernier >= 32) { dernier = t; for (const st of VAGUES.values()) if (st.vu) dessine(st, t); }
  if (!calme.matches && [...VAGUES.values()].some((st) => st.vu)) boucle = requestAnimationFrame(tic);
}
const relance = () => { if (!boucle) boucle = requestAnimationFrame(tic); };

const vue = new IntersectionObserver((es) => es.forEach((e) => {
  const st = VAGUES.get(e.target); if (!st) return;
  st.vu = e.isIntersecting;
  if (st.vu) { dessine(st, performance.now()); relance(); }
}));
const mesure = new ResizeObserver((es) => es.forEach((e) => { const st = VAGUES.get(e.target); if (st) { taille(st); dessine(st, performance.now()); } }));

document.querySelectorAll('canvas.vague').forEach((el) => {
  const st = { el, cx: el.getContext('2d'), s: graine(el.dataset.graine || ''), vu: false };
  VAGUES.set(el, st); couleurs(st); taille(st);
  vue.observe(el); mesure.observe(el);
});
// changement de thème : les couleurs sont relues, l'image redessinée aussitôt
new MutationObserver(() => VAGUES.forEach((st) => { couleurs(st); dessine(st, performance.now()); }))
  .observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
document.addEventListener('visibilitychange', relance);
calme.addEventListener('change', relance);
