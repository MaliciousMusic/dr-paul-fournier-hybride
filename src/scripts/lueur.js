// ===== lueur.js : la lueur de « choisi » de FRAMEWORK (charte, D8, 4 déc. 2026), reprise pour le site du Dr Paul Fournier =====
// Repris de bikecad-framework/src/lueur.js. Seuls changent : les familles de tuiles (navigation, touches, tuiles, repères du bandeau,
// horaires), le bleu clair (nappes turquoise, peintes sans addition), l'état « choisi » (page en cours, thème en cours, horaires ouverts) et le noir, lu sur la tuile (thème noir ou zone .sombre).
// En blanc, rien : le « choisi » y est la touche relevée seule. Mouvement réduit : la lueur sans vie.
// seulement ; mouvement réduit : la lueur sans vie. La tuile n'est suivie que choisie, survolée, ou le temps de s'éteindre.
const LUEUR_FAM = ['.nav a', '.theme button', '.btn:not(.btn-plein)', 'a.tuile', '.reperes a', '.horaires > summary', '.mobile-in a', '.burger'].join(', ');
const LUEUR_ON = '[aria-current="page"], [aria-pressed="true"], [open] > summary, .lueur-allumee';
const LUEUR = new Map();
const lueurReduit = matchMedia('(prefers-reduced-motion: reduce)');
let lueurBoucle = 0, lueurT0 = 0, lueurAppui = null, lueurSurvol = null, lueurForce = .8, lueurCycle = 8;
// la lueur vit en noir (nappe blanche) et en bleu clair (nappe turquoise profond) ; en blanc, rien
const lueurNoir = (el) => !!el.closest("[data-theme='noir'], .sombre") || (document.documentElement.dataset.theme === 'bleu' && !el.closest('.sombre'));
const lueurClair = (el) => !el.closest("[data-theme='noir'], .sombre");
const lueurBruit = (x, s) => (Math.sin(x + s) + .6 * Math.sin(1.618 * x + 2.1 * s) + .35 * Math.sin(2.718 * x + 3.7 * s)) / 1.95;
const lueurRessort = (st, k, cible, raid, amort, dt) => { const v = k + 'v'; st[v] += ((cible - st[k]) * raid - st[v] * amort) * dt; st[k] += st[v] * dt; };
const lueurTaille = new ResizeObserver((es) => es.forEach((e) => { const st = LUEUR.get(e.target); if (st) { st.w = e.target.offsetWidth; st.h = e.target.offsetHeight; } }));
let lueurSonde = null;
function lueurRgb(el, v) {
  if (!lueurSonde) lueurSonde = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const i = document.createElement('i'); i.style.cssText = `display:none;color:var(${v})`; el.appendChild(i);
  const c = getComputedStyle(i).color; i.remove();
  lueurSonde.fillStyle = '#000'; lueurSonde.fillStyle = c; lueurSonde.fillRect(0, 0, 1, 1);
  const d = lueurSonde.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
}
function lueurJetons() {
  const cs = getComputedStyle(document.documentElement);
  lueurForce = parseFloat(cs.getPropertyValue('--lueur-force')) || .8; lueurCycle = parseFloat(cs.getPropertyValue('--lueur-cycle')) || 8;
}

function lueurSuivre(el) {
  let st = LUEUR.get(el); if (st) return st;
  st = { el, on: false, hov: false, lv: 0, lvv: 0, hv: 0, hvv: 0, f: .5, fv: 0, bp: 0, bpv: 0, px: .5, py: 1, s1: Math.random() * 100, s2: Math.random() * 100,
    w: el.offsetWidth, h: el.offsetHeight, pos: '', cv: null, cx: null, k: null, anneau: null,
    // hauteur de nappe plafonnée (--lueur-hmax, px) : une grande tuile (carte de projet) garde une nappe de bas de carte
    hmax: parseFloat(getComputedStyle(el).getPropertyValue('--lueur-hmax')) || Infinity };
  if (getComputedStyle(el).position === 'static') { st.pos = el.style.position; el.style.position = 'relative'; st.posee = true; }
  LUEUR.set(el, st); lueurTaille.observe(el);
  el.setAttribute('data-lueur', 'survol'); el.style.setProperty('--lv', '0'); el.style.setProperty('--la', '0');   // pas de repli à pleine force avant la première image
  if (!lueurBoucle) { lueurT0 = 0; lueurBoucle = requestAnimationFrame(lueurTic); }
  return st;
}
function lueurLacher(st) {
  const el = st.el; LUEUR.delete(el); lueurTaille.unobserve(el);
  el.removeAttribute('data-lueur'); for (const p of ['--lv', '--la', '--lh']) el.style.removeProperty(p);
  if (st.posee) el.style.position = st.pos;
  if (st.cv) st.cv.remove();
}
// une tuile devient choisie (ou ne l'est plus) : la règle CSS suit dès la mutation, avant l'image suivante
function lueurEtat(el) {
  if (!lueurNoir(el)) return;
  const on = el.matches(LUEUR_ON), st = LUEUR.get(el);
  if (!on && !st) return;
  const s = st || lueurSuivre(el);
  // le plafond suit l'état : une carte dépliée monte plus haut qu'une carte repliée (--lueur-hmax relu)
  s.hmax = parseFloat(getComputedStyle(el).getPropertyValue('--lueur-hmax')) || Infinity;
  if (on && !s.on) {
    s.lv = Math.max(s.lv, st ? s.lv : .5); s.k = null;
    const a = lueurAppui; if (a && performance.now() - a.t < 900 && el.contains(a.cible)) { const r = el.getBoundingClientRect(); s.anneau = { x: a.x - r.left, y: a.y - r.top, t: performance.now() }; s.bpv += 1.6; }
  }
  if (!on && s.on) s.quitte = true;
  s.on = on; el.setAttribute('data-lueur', on ? 'on' : 'survol');
  if (!lueurBoucle) lueurBoucle = requestAnimationFrame(lueurTic);
}
function lueurBalayer(racine) {
  if (racine.matches?.(LUEUR_FAM)) lueurEtat(racine);
  racine.querySelectorAll?.(LUEUR_FAM).forEach(lueurEtat);
}

// ---------- la vie : trois nappes ondulées et l'anneau du clic, sur un canevas sous le texte ----------
function lueurDessiner(st, dt, T, now) {
  const { w, h: hTuile, el } = st; if (!w || !hTuile) return;
  const h = Math.min(hTuile, st.hmax);   // hauteur des nappes ; le canevas couvre toute la tuile, les nappes partent de son bas
  if (!st.cv || !st.cv.isConnected) {
    st.cv = document.createElement('canvas'); st.cv.className = 'lueur-c'; st.cv.setAttribute('aria-hidden', 'true'); el.appendChild(st.cv);
    st.cx = st.cv.getContext('2d'); st.flou = 0;
  }
  if (st.flou !== h) { st.flou = h; st.cv.style.filter = `blur(${Math.max(1.2, h * .035).toFixed(1)}px)`; }
  if (!st.k) st.k = [lueurRgb(el, '--lueur-1'), lueurRgb(el, '--lueur-2'), lueurRgb(el, '--lueur-3')];
  const d = devicePixelRatio || 1, W = Math.round(w * d), H = Math.round(hTuile * d), c = st.cx;
  if (st.cv.width !== W || st.cv.height !== H) { st.cv.width = W; st.cv.height = H; }
  c.setTransform(d, 0, 0, d, 0, (hTuile - h) * d); c.clearRect(0, h - hTuile, w, hTuile); c.globalCompositeOperation = lueurClair(el) ? 'source-over' : 'lighter';
  const o = Math.min(1.25, Math.max(0, st.lv)), ak = Math.min(1, o * 1.4) * Math.min(1, lueurForce * .5);
  const base = .06 + .24 * o + .07 * lueurBruit(T * .42, st.s1), A = Math.max(1.5, h * .05), al = [.6, .38, .26];
  for (let i = 0; i < 3; i++) {
    const lv = h * (base + (2 - i) * .075), ph = st.s2 + i * 1.9, sp = 1 + i * .3, haut = h * st.bp;
    const y = (x) => { const u = x / w, e = (u - st.f) / .24; return h - lv - A * (.6 * Math.sin(u * 6.6 + T * .5 * sp + ph) + .4 * Math.sin(u * 13.1 - T * .8 * sp + ph * 1.7) + .25 * Math.sin(u * 3.1 + T * .3 + ph * 2.3)) - haut * Math.exp(-e * e); };
    c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w + 4; x += 4) c.lineTo(x, y(x)); c.lineTo(w, h); c.closePath();
    const [r, g, b] = st.k[i], gr = c.createLinearGradient(0, Math.max(0, h - lv - A * 1.3 - haut), 0, h), a = al[i] * ak;
    gr.addColorStop(0, `rgba(${r},${g},${b},${(a * .35).toFixed(3)})`); gr.addColorStop(1, `rgba(${r},${g},${b},${a.toFixed(3)})`);
    c.fillStyle = gr; c.fill();
  }
  const an0 = st.anneau, an = an0 && { ...an0, y: an0.y - (hTuile - h) };   // repère des nappes : décalé de la part plafonnée
  if (an) {
    const p = Math.max(0, (now - an.t) / 900);   // l'horloge de l'image peut précéder celle du clic : jamais de rayon négatif
    if (p >= 1) st.anneau = null;   // (an : copie de st.anneau dans le repère des nappes)
    else {
      // l'onde du banc d'essai (docs/ui/lueur) : une bande douce, pas un trait ; elle s'ouvre en cubic-bezier(.15, .7, .3, 1) de 4 %
      // à 105 % du coin le plus loin et s'efface d'une opacité de départ à 48 % (4 déc. 2026 : le trait vif faisait onde de choc)
      const e = lueurCourbe(p), R = Math.max(.5, Math.hypot(Math.max(an.x, w - an.x), Math.max(an.y, h - an.y)) * 1.05 * (.04 + .96 * e)), fa = (1 - e) * Math.min(1, lueurForce * .6);
      const [r2, g2, b2] = st.k[1], [r3, g3, b3] = st.k[2], gr = c.createRadialGradient(an.x, an.y, 0, an.x, an.y, R);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.52, `rgba(${r3},${g3},${b3},0)`);
      gr.addColorStop(.7, `rgba(${r3},${g3},${b3},${(fa * .85).toFixed(3)})`); gr.addColorStop(.8, `rgba(${r2},${g2},${b2},${(fa * .55).toFixed(3)})`); gr.addColorStop(1, `rgba(${r2},${g2},${b2},0)`);
      c.fillStyle = gr; c.beginPath(); c.arc(an.x, an.y, R, 0, 6.2832); c.fill();
    }
  }
}

// cubic-bezier(.15, .7, .3, 1) de l'onde du banc : x(t) inversé par Newton, puis y(t)
function lueurCourbe(x) {
  const bz = (t, a, b) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
  let t = x; for (let i = 0; i < 6; i++) { const d = 3 * .15 * (1 - t) * (1 - t) + 6 * (.3 - .15) * t * (1 - t) + 3 * (1 - .3) * t * t; if (Math.abs(d) < 1e-6) break; t = Math.min(1, Math.max(0, t - (bz(t, .15, .3) - x) / d)); }
  return bz(t, .7, 1);
}

// la boucle se replanifie d'abord et chaque tuile est isolée : une tuile en faute est lâchée, les autres continuent de s'éteindre
// (4 déc. 2026 : une exception arrêtait la boucle et laissait toutes les tuiles allumées)
function lueurTic(now) {
  lueurBoucle = requestAnimationFrame(lueurTic);
  const dt = Math.min(.05, lueurT0 ? (now - lueurT0) / 1000 : 0); lueurT0 = now;
  const T = now / 1000 / lueurCycle * Math.PI * 2, calme = lueurReduit.matches;
  for (const st of [...LUEUR.values()]) try {
    const el = st.el;
    if (!el.isConnected || !lueurNoir(el)) { lueurLacher(st); continue; }
    st.hov = el === lueurSurvol && !el.matches(':disabled, [aria-disabled="true"]');   // relu à chaque image : jamais de survol resté collé
    const cible = st.on ? 1 : st.hov ? .5 : 0;
    // montée : ressort (elle déborde un peu) ; descente (une autre tuile est choisie, le curseur s'en va) : sortie douce, sans rebond
    // le survol quitté s'éteint vite (τ 90 ms), la tuile déchoisie plus lentement (τ 300 ms)
    if (st.on || st.lv < .01) st.quitte = false;
    if (calme) { st.lv = cible; st.lvv = 0; } else if (cible < st.lv) { st.lv += (cible - st.lv) * (1 - Math.exp(-dt / (st.quitte ? .3 : .09))); st.lvv = 0; } else lueurRessort(st, 'lv', cible, 70, 12, dt);
    if (!st.on && !st.hov && st.lv < .01 && Math.abs(st.lvv) < .05 && !st.anneau) { lueurLacher(st); continue; }
    lueurRessort(st, 'hv', st.hov ? 1 : 0, 60, 14, dt);
    lueurRessort(st, 'f', st.hov ? st.px : .5 + .26 * lueurBruit(T * .7, st.s2), 55, 6.5, dt);
    lueurRessort(st, 'bp', st.hv * .09, 30, 6, dt);
    const lv = Math.max(0, st.lv) * (calme || !st.on ? 1 : 1 + .14 * lueurBruit(T, st.s1));   // respiration : jamais deux fois la même
    el.style.setProperty('--lv', lv.toFixed(3)); el.style.setProperty('--la', (Math.min(1, lv * 2.4) * lueurForce).toFixed(3)); el.style.setProperty('--lh', Math.min(st.h, st.hmax) + 'px');
    if (calme || st.lv < .02) { if (st.cv) { st.cv.remove(); st.cv = null; } } else lueurDessiner(st, dt, T, now);
  } catch (e) { lueurLacher(st); }
  if (!LUEUR.size) { cancelAnimationFrame(lueurBoucle); lueurBoucle = 0; }
}

function lueurDemarrer() {
  lueurJetons();
  new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === 'attributes') {
        if (m.target === document.documentElement) { lueurJetons(); lueurBalayer(document.body); }
        else if (m.target.matches('details')) { const s = m.target.querySelector(':scope > summary'); if (s?.matches(LUEUR_FAM)) lueurEtat(s); }
        else if (m.target.matches(LUEUR_FAM)) lueurEtat(m.target);
      } else for (const n of m.addedNodes) if (n.nodeType === 1 && n.className !== 'lueur-c') lueurBalayer(n);
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed', 'aria-current', 'open', 'class'] });
  new MutationObserver(() => { lueurJetons(); lueurBalayer(document.body); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  addEventListener('pointerdown', (e) => { lueurAppui = { cible: e.target, x: e.clientX, y: e.clientY, t: performance.now() }; const st = LUEUR.get(e.target.closest?.(LUEUR_FAM)); if (st) st.bpv += 1.2; }, true);
  addEventListener('pointerover', (e) => {
    const el = e.target.closest?.(LUEUR_FAM) || null;   // les cartes de projet aussi : survolées, elles s'éveillent comme une touche (4 déc. 2026)
    if (el === lueurSurvol) return;
    if (lueurSurvol && LUEUR.get(lueurSurvol)) LUEUR.get(lueurSurvol).hov = false;
    lueurSurvol = el; if (!el || !lueurNoir(el) || el.matches(':disabled, [aria-disabled="true"]')) return;
    const st = lueurSuivre(el); st.hov = true; if (el.matches(LUEUR_ON)) st.on = true, el.setAttribute('data-lueur', 'on');
  }, true);
  addEventListener('pointermove', (e) => { const st = lueurSurvol && LUEUR.get(lueurSurvol); if (!st) return; const r = lueurSurvol.getBoundingClientRect(); st.px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); st.py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { if (lueurSurvol && LUEUR.get(lueurSurvol)) LUEUR.get(lueurSurvol).hov = false; lueurSurvol = null; });
  lueurBalayer(document.body);
}
lueurDemarrer();
