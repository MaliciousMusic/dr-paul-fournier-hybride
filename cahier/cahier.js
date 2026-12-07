// ===== Cahier de propositions : données et comportements =====
// Polices (sourcées, licences), palettes (contrastes calculés), icônes (dessinées pour le cahier), choix gardés (localStorage),
// curseurs à tirer, fonds animés, onde au clic, rail qui suit la lecture.

/* ---------- icônes : grille 24, trait 1,5, bouts ronds, une seule couche ---------- */
const ICONES = {
  dent: '<path d="M7 3.5c-2 0-3.5 1.6-3.5 4 0 2.6 1.2 4.4 1.8 7 .5 2.4.8 6 2.2 6 1.3 0 1.4-3.6 2.2-5.2.4-.8 1.4-.8 1.8 0 .8 1.6.9 5.2 2.2 5.2 1.4 0 1.7-3.6 2.2-6 .6-2.6 1.8-4.4 1.8-7 0-2.4-1.5-4-3.5-4-1.6 0-2.4 1-4.5 1S8.6 3.5 7 3.5Z"/>',
  implant: '<path d="M7.5 3.5h9c0 2-1 3.5-2.5 3.5h-4C8.5 7 7.5 5.5 7.5 3.5Z"/><path d="M9.5 9h5l-.6 9.5L12 21l-1.9-2.5L9.5 9Z"/><path d="M9.6 11.5h4.8M9.8 14h4.4M10 16.5h4"/>',
  os: '<path d="M8.3 6.2a2.3 2.3 0 1 0-3.4 2.9 2.3 2.3 0 1 0 3 3.2l3.8 3.8a2.3 2.3 0 1 0 3.2 3 2.3 2.3 0 1 0 2.9-3.4 2.3 2.3 0 1 0-3-3.2l-3.8-3.8a2.3 2.3 0 1 0-2.7-2.5Z"/>',
  reconstruction: '<path d="M4 15.5c0-2 1-3 2.3-3s2 .9 2 2.3v4.7M10 19.5v-5c0-1.4.8-2.3 2-2.3s2 .9 2 2.3v5M16 19.5v-4.7c0-1.4.7-2.3 2-2.3s2 1 2 3"/><path d="M3 19.5h18M7 8.5 12 4l5 4.5"/>',
  sagesse: '<path d="M6 5.5c-1.7 0-3 1.4-3 3.4 0 2.2 1 3.7 1.5 5.9.4 2 .7 5 1.9 5 1.1 0 1.2-3 1.9-4.4.3-.7 1.2-.7 1.5 0 .7 1.4.8 4.4 1.9 4.4 1.2 0 1.4-3 1.9-5 .5-2.2 1.5-3.7 1.5-5.9 0-2-1.3-3.4-3-3.4-1.4 0-2 .8-3.8.8S7.4 5.5 6 5.5Z"/><path d="M19 3v5M16.5 5.5h5"/>',
  gencive: '<path d="M3 9.5c3 2.4 6 3.5 9 3.5s6-1.1 9-3.5"/><path d="M6 11.3V16c0 1.4.7 2.5 1.8 2.5S9.5 17.4 9.5 16v-3.4M14.5 12.6V16c0 1.4.6 2.5 1.7 2.5S18 17.4 18 16v-4.7"/>',
  levres: '<path d="M3 12c2.5-3 4.5-4.5 6.5-4.5 1 0 1.8.6 2.5.6s1.5-.6 2.5-.6c2 0 4 1.5 6.5 4.5-2.5 3.5-5.5 5-9 5s-6.5-1.5-9-5Z"/><path d="M3 12h18"/>',
  sommeil: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10Z"/><path d="M15 4h4l-4 4h4"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  telephone: '<path d="M6 3h3.5L11 8 8.5 9.5c1 2.5 3.5 5 6 6L16 13l5 1.5V18c0 1.5-1 3-3 3C10 21 3 14 3 6c0-1.5 1.5-3 3-3Z"/>',
  calendrier: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z"/><path d="M4 9.5h16M8.5 2.5v3M15.5 2.5v3"/>',
  horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  lieu: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  video: '<circle cx="12" cy="12" r="8.5"/><path d="M10.2 8.8v6.4l5-3.2-5-3.2Z"/>',
  article: '<path d="M6 3.5h8.5L19 8v12.5H6Z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h7"/>',
  formation: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z"/><path d="M6.5 11v5c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-5M21.5 9v5"/>',
  adresser: '<path d="M3 12h11M10 8l4 4-4 4"/><path d="M14 4.5h3.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H14"/>',
  equipe: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.8-3 3-4.8 5.5-4.8s4.7 1.8 5.5 4.8M15.5 5.3a3 3 0 0 1 0 5.6M17.5 14.6c1.6.6 2.7 2.2 3 4.4"/>',
  mail: '<path d="M3.5 6.5h17v11h-17Z"/><path d="M3.5 7l8.5 6.5L20.5 7"/>',
  soin: '<path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6l7-3Z"/><path d="M9 12l2 2 4-4"/>',
  langue: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5Z"/>',
  recherche: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  fleche: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  lune: '<path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1Z"/>',
  goutte: '<path d="M12 3.5c3.4 4.2 6 7.6 6 10.9a6 6 0 0 1-12 0c0-3.3 2.6-6.7 6-10.9Z"/>',
  maison: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.5Z"/><path d="M9.5 20.5V14h5v6.5"/>',
};
const NOMS_ICONES = { dent: 'Dent', implant: 'Implant', os: 'Os', reconstruction: 'Arcade', sagesse: 'Sagesse', gencive: 'Gencive', levres: 'Lèvres', sommeil: 'Anesthésie', cube: 'Impression 3D', telephone: 'Téléphone', calendrier: 'Rendez-vous', horloge: 'Horaires', lieu: 'Lieu', video: 'Vidéo', article: 'Article', formation: 'Formation', adresser: 'Adresser', equipe: 'Équipe', mail: 'E-mail', soin: 'Sécurité', langue: 'Langue', recherche: 'Chercher', plus: 'Ouvrir', fermer: 'Fermer', menu: 'Menu', fleche: 'Suite', soleil: 'Clair', lune: 'Sombre', goutte: 'Bleu', maison: 'Accueil' };
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[n] || ''}</svg>`;
document.querySelectorAll('i[data-i]').forEach((i) => { i.outerHTML = svg(i.dataset.i); });
document.querySelectorAll('[data-icones]').forEach((g) => {
  g.innerHTML = Object.keys(ICONES).map((n) => `<div>${svg(n)}<span>${NOMS_ICONES[n]}</span></div>`).join('');
});

/* ---------- polices : 30 familles, sourcées et vérifiées (décembre 2026) ---------- */
const GF = 'Google Fonts', FS = 'Fontshare', OFL = 'SIL OFL 1.1, libre y compris commercial', FFL = 'ITF Free Font License, libre y compris commercial';
const gf = (n) => `https://fonts.google.com/specimen/${n.replace(/ /g, '+')}`;
const fs = (n) => `https://www.fontshare.com/fonts/${n}`;
const POLICES = [
  { n: 'Manrope', c: 'sans', s: GF, l: OFL, u: gf('Manrope'), g: [300, 400, 600, 800], why: 'La police du calendrier (planche 3) : ronde, calme, très lisible en petit. Bonne pour tout le site.', role: 'Texte et titres' },
  { n: 'Satoshi', c: 'sans', s: FS, l: FFL, u: fs('satoshi'), g: [300, 400, 500, 700], why: 'Géométrique moderne, nette sans être froide. Le choix « pro » le plus sûr.', role: 'Texte et titres', reco: true },
  { n: 'General Sans', c: 'sans', s: FS, l: FFL, u: fs('general-sans'), g: [300, 400, 500, 600], why: 'Un peu plus de caractère dans les capitales ; va bien avec le lagon.', role: 'Titres' },
  { n: 'Geist', c: 'sans', s: GF, l: OFL, u: gf('Geist'), g: [300, 400, 500, 700], why: 'Neutre et précise, dessinée pour les interfaces : la direction « Instrument ».', role: 'Texte' },
  { n: 'Geist Mono', c: 'mono', s: GF, l: OFL, u: gf('Geist Mono'), g: [300, 400, 500], why: 'Les petites notes en capitales des planches 1 et 10 : libellés, horaires, coordonnées.', role: 'Libellés', reco: true },
  { n: 'Inter Tight', c: 'sans', s: GF, l: OFL, u: gf('Inter Tight'), g: [100, 200, 400, 600], why: 'En 100 ou 200 : les grands chiffres fins de la météo (planche 7).', role: 'Chiffres' },
  { n: 'Instrument Sans', c: 'sans', s: GF, l: OFL, u: gf('Instrument Sans'), g: [400, 500, 600, 700], why: 'Sobre et élégante ; s’accorde avec sa sœur à empattements.', role: 'Texte' },
  { n: 'Instrument Serif', c: 'serif', s: GF, l: OFL, u: gf('Instrument Serif'), g: [400], why: 'Titres doux et éditoriaux, comme l’affiche en capitales (planche 5).', role: 'Titres' },
  { n: 'Onest', c: 'sans', s: GF, l: OFL, u: gf('Onest'), g: [300, 400, 500, 700], why: 'Chaleureuse et très lisible ; dessinée aussi en cyrillique (patients internationaux).', role: 'Texte' },
  { n: 'Plus Jakarta Sans', c: 'sans', s: GF, l: OFL, u: gf('Plus Jakarta Sans'), g: [300, 400, 600, 800], why: 'Moderne, un peu ronde, belles capitales.', role: 'Texte et titres' },
  { n: 'Hanken Grotesk', c: 'sans', s: GF, l: OFL, u: gf('Hanken Grotesk'), g: [300, 400, 500, 700], why: 'Grotesque suisse, discrète : laisse parler la mise en page.', role: 'Texte' },
  { n: 'Switzer', c: 'sans', s: FS, l: FFL, u: fs('switzer'), g: [300, 400, 500, 600], why: 'Neutre « suisse » plus moderne qu’Helvetica ; très bonne en texte courant.', role: 'Texte' },
  { n: 'Cabinet Grotesk', c: 'display', s: FS, l: FFL, u: fs('cabinet-grotesk'), g: [400, 500, 700, 800], why: 'Titres expressifs, un peu éditoriaux.', role: 'Titres' },
  { n: 'Clash Grotesk', c: 'display', s: FS, l: FFL, u: fs('clash-grotesk'), g: [300, 400, 500, 600], why: 'Serrée et graphique, comme le mot « Menu » de la planche 9.', role: 'Titres' },
  { n: 'Space Grotesk', c: 'sans', s: GF, l: OFL, u: gf('Space Grotesk'), g: [300, 400, 500, 700], why: 'Technique et singulière ; un peu froide pour un cabinet.', role: 'Titres' },
  { n: 'Space Mono', c: 'mono', s: GF, l: OFL, u: gf('Space Mono'), g: [400, 700], why: 'La mono à empattements du mot « Profiles » (planche 1).', role: 'Libellés' },
  { n: 'JetBrains Mono', c: 'mono', s: GF, l: OFL, u: gf('JetBrains Mono'), g: [300, 400, 500], why: 'Mono très lisible, chiffres nets pour les horaires.', role: 'Libellés' },
  { n: 'IBM Plex Mono', c: 'mono', s: GF, l: OFL, u: gf('IBM Plex Mono'), g: [300, 400, 500], why: 'La mono de la famille Plex (FRAMEWORK) ; plus chaude que les autres.', role: 'Libellés' },
  { n: 'Fraunces', c: 'serif', s: GF, l: OFL, u: gf('Fraunces'), g: [300, 400, 600], why: 'Empattements doux, presque gourmands : pour une voix plus humaine.', role: 'Titres' },
  { n: 'Newsreader', c: 'serif', s: GF, l: OFL, u: gf('Newsreader'), g: [300, 400, 500], why: 'Faite pour lire longtemps : les articles et la presse.', role: 'Articles' },
  { n: 'Cormorant Garamond', c: 'serif', s: GF, l: OFL, u: gf('Cormorant Garamond'), g: [300, 400, 600], why: 'Capitales espacées comme sur l’affiche (planche 5) ; seulement en grand.', role: 'Titres' },
  { n: 'Bricolage Grotesque', c: 'display', s: GF, l: OFL, u: gf('Bricolage Grotesque'), g: [300, 400, 600, 800], why: 'Très expressive : à réserver à une accroche, sans doute trop pour un chirurgien.', role: 'Accroche' },
  { n: 'Figtree', c: 'sans', s: GF, l: OFL, u: gf('Figtree'), g: [300, 400, 600, 800], why: 'Amicale et simple, rassurante pour les patients anxieux.', role: 'Texte' },
  { n: 'Funnel Display', c: 'display', s: GF, l: OFL, u: gf('Funnel Display'), g: [300, 400, 600, 800], why: 'Arrondie et contemporaine, lien avec les ovales du lagon.', role: 'Titres' },
  { n: 'Host Grotesk', c: 'sans', s: GF, l: OFL, u: gf('Host Grotesk'), g: [300, 400, 500, 700], why: 'Grotesque récente, sobre, de bonnes proportions en titre.', role: 'Texte et titres' },
  { n: 'Erode', c: 'serif', s: FS, l: FFL, u: fs('erode'), g: [300, 400, 500], why: 'Empattements nets et modernes : un « médical premium ».', role: 'Titres' },
  { n: 'Zodiak', c: 'serif', s: FS, l: FFL, u: fs('zodiak'), g: [300, 400, 700], why: 'Contrastée, élégante en très grand.', role: 'Titres' },
  { n: 'Outfit', c: 'sans', s: GF, l: OFL, u: gf('Outfit'), g: [200, 300, 400, 600], why: 'Géométrique ronde, proche du menu de la planche 9.', role: 'Texte' },
  { n: 'Sora', c: 'sans', s: GF, l: OFL, u: gf('Sora'), g: [200, 300, 400, 600], why: 'Large et technique, bonne en chiffres.', role: 'Titres' },
  { n: 'Albert Sans', c: 'sans', s: GF, l: OFL, u: gf('Albert Sans'), g: [200, 300, 400, 600], why: 'Inspirée des grotesques scandinaves, claire et calme.', role: 'Texte' },
];
const CAT = { sans: 'Sans empattement', serif: 'À empattements', mono: 'Chasse fixe', display: 'Titrage' };
const catalogue = document.getElementById('catalogue-polices');
let texteSpecimen = 'Implants et greffe osseuse';
function rendPolices(filtre = 'tout') {
  if (!catalogue) return;
  catalogue.innerHTML = POLICES.filter((p) => filtre === 'tout' || p.c === filtre).map((p, i) => `
    <article class="option police" data-option="police-${slug(p.n)}">
      <div class="scene" style="font-family:'${p.n}'">
        <div class="specimen-grand" style="font-weight:${p.c === 'mono' ? 400 : p.g[Math.min(1, p.g.length - 1)]}">${esc(texteSpecimen)}</div>
        <div class="specimen-texte">Le Dr Paul Fournier vous reçoit à Clermont-Ferrand et à Brioude. Rendez-vous par téléphone : 04 73 75 80 58, du lundi au vendredi.</div>
        <div class="graisses">${p.g.map((g) => `<span style="font-weight:${g}">Aa</span>`).join('')}</div>
        <div class="alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 éèàçœ « » – €</div>
        <div class="fiche"><span>${CAT[p.c]}</span><span>${p.s}</span><span>${p.l}</span><span>${p.role}</span>${p.reco ? '<span style="background:#111;color:#fff">Recommandée</span>' : ''}<a href="${p.u}" target="_blank" rel="noopener">Source ↗</a></div>
      </div>
      <div class="legende"><span class="lettre">${String(i + 1).padStart(2, '0')}</span><h3>${p.n}</h3><p>${p.why}</p><button class="garder" type="button" data-groupe="polices" data-multi>Je garde</button></div>
    </article>`).join('');
  brancheGarder(catalogue);
}
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-');
const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
document.querySelectorAll('[data-filtre-police]').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('[data-filtre-police]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  rendPolices(b.dataset.filtrePolice);
}));
document.getElementById('texte-specimen')?.addEventListener('input', (e) => {
  texteSpecimen = e.target.value || 'Implants et greffe osseuse';
  catalogue.querySelectorAll('.specimen-grand').forEach((s) => { s.textContent = texteSpecimen; });
});

/* ---------- palettes : rôles, valeurs, contraste du texte sur le fond (WCAG) ---------- */
const PALETTES = {
  brume: { nom: 'Brume', fond: '#f2f2ee', encre: '#24524a', roles: [['Fond', '#f2f2ee'], ['Carte (verre)', '#e3ebe4'], ['Sauge', '#9fcabe'], ['Sable', '#e8d7ad'], ['Jour choisi', '#f3e6b5'], ['Encre', '#24524a'], ['Encre douce', '#5c7a72']] },
  instrument: { nom: 'Instrument', fond: '#dcdcdb', encre: '#0d0d0d', roles: [['Fond', '#dcdcdb'], ['Carte', '#eef0f3'], ['Survol', '#ffffff'], ['Piste', '#c4c4c4'], ['Remplissage', '#a9a9a9'], ['Encre / action', '#0d0d0d'], ['Notes', '#6b6b68']] },
  lagon: { nom: 'Lagon', fond: '#eaf3f4', encre: '#06303a', roles: [['Glacier', '#eaf3f4'], ['Eau claire', '#a6e3ea'], ['Turquoise', '#35a8bb'], ['Lagon', '#0d6074'], ['Abysse', '#031a20'], ['Ovales', '#dcebea'], ['Lueur validée', '#8ad97f']] },
  aube: { nom: 'Aube', fond: '#fffdf8', encre: '#2c2117', roles: [['Papier', '#fffdf8'], ['Soleil', '#ffb547'], ['Halo 1', '#ffcd7d'], ['Halo 2', '#ffe2b0'], ['Pêche', '#f3a6a0'], ['Corail', '#f47a3a'], ['Encre', '#2c2117']] },
  clinique: { nom: 'Clinique douce (recommandée)', fond: '#f4f5f3', encre: '#0f2a2c', roles: [['Fond', '#f4f5f3'], ['Carte', '#ffffff'], ['Brume sauge', '#cfe3dc'], ['Turquoise', '#2dafbe'], ['Lagon', '#0a6f7d'], ['Encre', '#0f2a2c'], ['Noir action', '#0d0d0d']] },
};
const lum = (h) => { const c = h.match(/\w\w/g).map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
document.querySelectorAll('[data-palette]').forEach((el) => {
  const p = PALETTES[el.dataset.palette];
  el.innerHTML = `<div class="bandeau-palette">${p.roles.map(([, h]) => `<i style="background:${h}"></i>`).join('')}</div>` + p.roles.map(([r, h]) => {
    const best = Math.max(ratio(h, p.encre), ratio(h, '#ffffff')), sur = ratio(h, p.encre) >= ratio(h, '#ffffff') ? 'encre' : 'blanc';
    const cl = best >= 4.5 ? 'ok' : best >= 3 ? 'moyen' : 'non';
    return `<div class="palette-ligne"><i style="background:${h}"></i><div><b>${r}</b><span>${h.toUpperCase()}</span></div><span class="contraste ${cl}" title="Meilleur contraste du texte (${sur}) sur cette couleur">${best.toFixed(1)}:1 ${sur}</span></div>`;
  }).join('');
});

/* ---------- choix gardés : un par planche (ou plusieurs pour les polices), gardés d'une visite à l'autre ---------- */
const CLE = 'cahier-paul-choix';
let choix = {};
try { choix = JSON.parse(localStorage.getItem(CLE) || '{}'); } catch (e) { choix = {}; }
const sauve = () => { try { localStorage.setItem(CLE, JSON.stringify(choix)); } catch (e) {} rendRecap(); };
function brancheGarder(racine = document) {
  racine.querySelectorAll('.garder').forEach((b) => {
    const opt = b.closest('.option'), planche = b.closest('.planche');
    const groupe = b.dataset.groupe || planche?.id || 'divers', id = opt?.dataset.option || opt?.querySelector('h3')?.textContent || '';
    const nom = opt?.querySelector('.legende h3')?.textContent || id;
    const liste = () => (Array.isArray(choix[groupe]) ? choix[groupe] : choix[groupe] ? [choix[groupe]] : []);
    const etat = () => liste().some((c) => c.id === id);
    const montre = () => { b.setAttribute('aria-pressed', String(etat())); b.textContent = etat() ? 'Gardée' : 'Je garde'; opt?.classList.toggle('gardee', etat()); };
    if (b.dataset.branche) { montre(); return; }
    b.dataset.branche = '1';
    b.addEventListener('click', () => {
      const l = liste();
      if (etat()) choix[groupe] = l.filter((c) => c.id !== id);
      else choix[groupe] = b.hasAttribute('data-multi') ? [...l, { id, nom }] : [{ id, nom }];
      sauve();
      document.querySelectorAll('.garder').forEach((x) => x.dispatchEvent(new Event('montre')));
    });
    b.addEventListener('montre', montre);
    montre();
  });
}
function rendRecap() {
  const r = document.getElementById('recap'); if (!r) return;
  const planches = [...document.querySelectorAll('.planche[data-titre]')];
  const gr = { polices: 'Polices' };
  r.innerHTML = [...planches.map((p) => [p.id, p.dataset.titre]), ['polices', gr.polices]].filter(([id], i, a) => a.findIndex((x) => x[0] === id) === i).map(([id, t]) => {
    const l = Array.isArray(choix[id]) ? choix[id] : [];
    return `<div><b>${t}</b>${l.length ? `<span>${l.map((c) => esc(c.nom)).join(', ')}</span>` : '<span class="vide">Rien de gardé</span>'}</div>`;
  }).join('');
  const n = Object.values(choix).reduce((s, l) => s + (Array.isArray(l) ? l.length : 0), 0);
  const c = document.getElementById('compte-choix'); if (c) c.textContent = n;
}
document.getElementById('copier-choix')?.addEventListener('click', async () => {
  const lignes = [...document.querySelectorAll('#recap div')].map((d) => `${d.querySelector('b').textContent} : ${d.querySelector('span').textContent}`);
  const texte = `Choix pour le site du Dr Paul Fournier (${new Date().toLocaleDateString('fr-FR')})\n\n${lignes.join('\n')}`;
  try { await navigator.clipboard.writeText(texte); toast('Choix copiés : collez-les dans la conversation'); } catch (e) { toast('Copie impossible ici'); }
});
document.getElementById('effacer-choix')?.addEventListener('click', () => { choix = {}; sauve(); document.querySelectorAll('.garder').forEach((x) => x.dispatchEvent(new Event('montre'))); toast('Choix effacés'); });
function toast(t) { const el = document.querySelector('.toast'); if (!el) return; el.textContent = t; el.classList.add('vu'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('vu'), 2600); }

/* ---------- groupes de boutons à état (segmentés, paires, puces, onglets, thèmes) ---------- */
document.querySelectorAll('[data-groupe-etat]').forEach((g) => {
  const bs = g.querySelectorAll('button');
  bs.forEach((b) => b.addEventListener('click', () => {
    if (g.hasAttribute('data-plusieurs')) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
    else bs.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  }));
});
document.querySelectorAll('.inter').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'))));

/* ---------- curseurs « égaliseur » : on les tire, ils filtrent les pratiques ---------- */
document.querySelectorAll('.eq-piste').forEach((p) => {
  const bouton = p.querySelector('.eq-bouton'), plein = p.querySelector('.eq-plein');
  const place = (v) => {
    v = Math.max(0, Math.min(1, v)); p.dataset.v = v;
    const h = p.clientHeight - 34, y = (1 - v) * h, mid = h / 2;
    bouton.style.top = y + 'px';
    plein.style.top = Math.min(y, mid) + 12 + 'px'; plein.style.height = Math.abs(y - mid) + 10 + 'px';
    plein.style.opacity = Math.abs(v - 0.5) < 0.04 ? 0 : 1;
    const sortie = document.getElementById(p.dataset.sortie);
    if (sortie) sortie.textContent = v > 0.66 ? 'Fort' : v > 0.34 ? 'Moyen' : 'Faible';
  };
  place(parseFloat(p.dataset.v || 0.5));
  const tire = (e) => { const r = p.getBoundingClientRect(); place(1 - (e.clientY - r.top - 17) / (r.height - 34)); };
  p.addEventListener('pointerdown', (e) => { p.setPointerCapture(e.pointerId); tire(e); p.addEventListener('pointermove', tire); });
  p.addEventListener('pointerup', () => p.removeEventListener('pointermove', tire));
  p.tabIndex = 0; p.setAttribute('role', 'slider'); p.setAttribute('aria-valuemin', 0); p.setAttribute('aria-valuemax', 100);
  p.addEventListener('keydown', (e) => { const v = parseFloat(p.dataset.v); if (e.key === 'ArrowUp') place(v + 0.1); if (e.key === 'ArrowDown') place(v - 0.1); });
});

/* ---------- onde au clic ---------- */
document.querySelectorAll('.mvt-onde').forEach((el) => el.addEventListener('pointerdown', (e) => {
  const r = el.getBoundingClientRect(), s = document.createElement('span'), d = 80;
  s.style.cssText = `left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px;width:${d}px;height:${d}px`;
  el.appendChild(s); setTimeout(() => s.remove(), 820);
}));
document.querySelectorAll('[data-rejoue]').forEach((b) => b.addEventListener('click', () => {
  const c = document.getElementById(b.dataset.rejoue); if (!c) return;
  const n = c.cloneNode(true); c.replaceWith(n);
}));

/* ---------- fonds animés sur canevas : brume de particules, nappes à halo ---------- */
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
function canevas(el, dessine) {
  const c = document.createElement('canvas'); el.prepend(c);
  const x = c.getContext('2d'); let w = 0, h = 0, vu = false;
  const taille = () => { const r = el.getBoundingClientRect(); w = r.width; h = r.height; c.width = w; c.height = h; };
  new ResizeObserver(taille).observe(el); taille();
  new IntersectionObserver(([e]) => { vu = e.isIntersecting; }).observe(el);
  const tic = (t) => { if (vu || calme) dessine(x, w, h, t / 1000); if (!calme) requestAnimationFrame(tic); };
  requestAnimationFrame(tic);
}
document.querySelectorAll('.fond-brume').forEach((el) => {
  const pts = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.6 + .6, v: Math.random() * .3 + .05, p: Math.random() * 6 }));
  canevas(el, (c, w, h, T) => {
    c.clearRect(0, 0, w, h);
    const g = c.createRadialGradient(w * .75, h * .1, 10, w * .75, h * .1, w * .8);
    g.addColorStop(0, 'rgba(190,190,195,.9)'); g.addColorStop(1, 'rgba(244,244,244,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (const p of pts) { c.fillStyle = `rgba(130,130,135,${.25 + .25 * Math.sin(T + p.p)})`; c.beginPath(); c.arc(((p.x + T * p.v * .02) % 1) * w, (p.y * h * .7) + Math.sin(T * p.v + p.p) * 6, p.r, 0, 6.28); c.fill(); }
  });
});
document.querySelectorAll('.fond-halo').forEach((el) => {
  const k = [[10, 96, 116], [53, 211, 224], [180, 236, 240]];
  canevas(el, (c, w, h, T) => {
    c.clearRect(0, 0, w, h); c.filter = 'blur(14px)';
    for (let i = 0; i < 3; i++) {
      const base = h * (0.55 - i * 0.14);
      c.beginPath(); c.moveTo(0, h);
      for (let x = 0; x <= w + 8; x += 8) { const u = x / w; c.lineTo(x, h - base - 18 * Math.sin(u * 5 + T * .4 + i) - 10 * Math.sin(u * 11 - T * .6 + i * 2)); }
      c.lineTo(w, h); c.closePath();
      const g = c.createLinearGradient(0, h - base - 40, 0, h); const [r, gg, b] = k[2 - i];
      g.addColorStop(0, `rgba(${r},${gg},${b},0)`); g.addColorStop(1, `rgba(${r},${gg},${b},${[.35, .5, .75][i]})`); c.fillStyle = g; c.fill();
    }
    c.filter = 'none';
  });
});

/* ---------- rail : la planche lue s'allume ---------- */
const liens = new Map([...document.querySelectorAll('.rail a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
const lecture = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  liens.forEach((a) => a.classList.remove('ici'));
  liens.get(e.target.id)?.classList.add('ici');
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach((s) => { if (liens.has(s.id)) lecture.observe(s); });

rendPolices();
brancheGarder();
rendRecap();
