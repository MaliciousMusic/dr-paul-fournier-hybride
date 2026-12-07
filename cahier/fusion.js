// ===== fusion.js : deuxième étape, les assemblages (décembre 2026) =====
// Chaque proposition est une recette : quels fonds (B maillé, G grain), quelles cartes (A verre, C plateau, G corail, H lagon et leurs
// croisements), quelle température domine (Lagon froid, Aube chaud), quelle navigation (D dock, E menu plein écran).
// La recette fabrique la page d'accueil (bureau), le téléphone avec le dock, et le téléphone avec le menu ouvert.
// Ce fichier tourne avant cahier.js : les icônes <i data-i> et les boutons « Je garde » sont branchés ensuite.

const SOINS = [
  ['implant', 'Les implants', 'froid'], ['os', 'La régénération osseuse', 'froid'], ['reconstruction', 'La reconstruction complète', 'froid'],
  ['cube', 'L’impression 3D', 'froid'], ['sagesse', 'Les dents de sagesse', 'chaud'], ['gencive', 'La chirurgie plastique parodontale', 'chaud'],
  ['levres', 'Le repositionnement de la lèvre supérieure', 'chaud'], ['sommeil', 'L’anesthésie générale et les patients anxieux', 'chaud'],
];
// le spectre : du lagon profond au corail, une teinte par pratique
const SPECTRE = ['#0d6074', '#167a8c', '#2696a6', '#35a8bb', '#c98f8a', '#e48a77', '#f07f5c', '#f47a3a'];
const spectre = (i) => `border-radius:26px;color:#fff;background:linear-gradient(170deg,${SPECTRE[i]},${SPECTRE[Math.min(i + 2, 7)]} 70%,#ffe2b0 140%)`;

const PROPOSITIONS = [
  { id: 'equilibre', l: 'A', nom: 'Équilibre', pitch: 'Les deux températures à parts égales : le froid pour les soins techniques, le chaud pour ceux qui touchent au confort et à l’apparence. Le maillé croisé tient la page, le grain croisé ouvre et ferme.',
    page: 'fx maille-croise', heros: 'fx fx-grain grain-croise', herosTexte: '#06303a', herosCote: 'k-verre',
    soin: (s) => (s[2] === 'froid' ? 'k-lagon k-arc' : 'k-corail k-arc'), lieux: 'k-verre', horaires: 'k-plateau', confreres: 'k-croise k-arc', pied: 'fx fx-grain grain-croise',
    cta: 'bf-encre', cta2: 'bf-verre', dock: '', menu: 'background:#031a20;color:#eaf3f4', menuCta: 'bf-corail', barre: 'menu',
    ingredients: ['Fond B croisé', 'Fond G croisé', 'Carte A', 'Carte C', 'Cartes G + H par famille', 'Nav D + E'] },
  { id: 'spectre', l: 'B', nom: 'Spectre', pitch: 'Les huit pratiques forment un dégradé continu du lagon au corail : on lit d’un coup que tout est relié. Fond maillé très pâle, plateaux creusés pour les informations pratiques.',
    page: 'fx maille-pale', heros: 'fx maille-croise', herosTexte: '#06303a', herosCote: 'k-plateau-glacier',
    soinStyle: (s, i) => spectre(i), soin: () => 'k-arc', lieux: 'k-plateau', horaires: 'k-plateau-glacier', confreres: 'k-lagon k-arc', pied: 'fx fx-grain grain-nuit',
    cta: 'bf-corail', cta2: 'bf-verre', dock: '', menu: 'background:linear-gradient(170deg,#0d6074,#35a8bb 55%,#f3a6a0);color:#fff', menuCta: 'bf-blanc', barre: 'nav',
    ingredients: ['Fond B pâle', 'Fond G nuit (pied)', 'Carte C', 'Dégradé G→H continu', 'Nav D + E'] },
  { id: 'lagon', l: 'C', nom: 'Lagon d’abord', pitch: 'Le turquoise domine, comme un cabinet de chirurgie lumineux. L’aube n’apparaît que pour ce qui appelle à agir : le bouton de rendez-vous et le jour d’aujourd’hui.',
    page: 'fx maille-lagon', heros: 'fx fx-grain grain-lagon', herosTexte: '#ffffff', herosCote: 'k-verre',
    soin: () => 'k-lagon k-arc', lieux: 'k-verre', horaires: 'k-plateau-glacier', confreres: 'k-verre-lagon', pied: 'fx fx-grain grain-lagon',
    cta: 'bf-corail', cta2: 'bf-blanc', dock: '', menu: 'background:#0d6074;color:#fff', menuCta: 'bf-corail', barre: 'menu',
    ingredients: ['Fond B lagon', 'Fond G lagon', 'Carte A', 'Carte C glacier', 'Carte H', 'Accent aube', 'Nav D + E'] },
  { id: 'aube', l: 'D', nom: 'Aube d’abord', pitch: 'Le chaud domine : un accueil doux, rassurant, pour les patients anxieux. Le lagon est réservé aux confrères, la seule zone froide de la page.',
    page: 'fx maille-aube', heros: 'fx fx-grain grain-aube', herosTexte: '#2c2117', herosCote: 'k-verre-aube', chaud: true,
    soin: (s, i) => (i % 2 ? 'k-aube k-arc' : 'k-corail k-arc'), lieux: 'k-verre-aube', horaires: 'k-plateau', confreres: 'k-lagon k-arc', pied: 'fx fx-grain grain-aube',
    cta: 'bf-encre', cta2: 'bf-verre', dock: 'chaud', menu: 'background:#2c2117;color:#ffe2b0', menuCta: 'bf-corail', barre: 'nav',
    ingredients: ['Fond B aube', 'Fond G aube', 'Carte A teintée', 'Carte C', 'Carte G', 'Carte H (confrères)', 'Nav D + E'] },
  { id: 'nuit', l: 'E', nom: 'Nuit', pitch: 'La version sombre du système : fond abysse, lueurs turquoise et corail dans le grain, verre lagon. Peut devenir le thème sombre de la variante retenue.',
    page: 'nuit', heros: 'fx fx-grain grain-nuit', herosTexte: '#eaf3f4', herosCote: 'k-verre-lagon', nuit: true,
    soin: (s) => (s[2] === 'froid' ? 'k-lagon k-arc' : 'k-corail k-arc'), lieux: 'k-verre-lagon', horaires: 'k-plateau', confreres: 'k-croise k-arc k-grain', pied: 'fx fx-grain grain-nuit',
    cta: 'bf-corail', cta2: 'bf-verre', dock: '', menu: 'background:linear-gradient(#031a20,#0d6074);color:#eaf3f4', menuCta: 'bf-corail', barre: 'menu',
    ingredients: ['Fond G nuit', 'Carte A lagon', 'Carte C sombre', 'Cartes G + H', 'Nav D + E'] },
  { id: 'editorial', l: 'F', nom: 'Éditorial calme', pitch: 'Le plus sobre : beaucoup de papier, des plateaux creusés en liste, la couleur ne vit que dans les pastilles d’icône. Le grain seulement dans l’appel aux confrères.',
    page: 'fx maille-pale', heros: 'fx fx-grain fx-grain-leger maille-aube', herosTexte: '#2c2117', herosCote: 'k-plateau', chaud: true, liste: true,
    soin: () => 'k-plateau', lieux: 'k-plateau', horaires: 'k-plateau-glacier', confreres: 'k-croise k-grain', pied: 'fx maille-aube',
    cta: 'bf-encre', cta2: 'bf-verre', dock: 'chaud', menu: 'background:#fffdf8;color:#2c2117', menuCta: 'bf-encre', barre: 'nav',
    ingredients: ['Fond B pâle + aube', 'Grain léger', 'Carte C en liste', 'Pastilles G / H', 'Nav D + E'] },
  { id: 'marine', l: 'G', nom: 'Marine, d’après l’ours', pitch: 'Construit autour du nouveau logo : son bleu marine devient l’encre et le grain pointillé de l’ours devient le fond G. Le lagon et l’aube restent pour les familles de soins.',
    page: 'fx maille-marine', heros: 'fx fx-grain grain-marine', herosTexte: '#ffffff', herosCote: 'k-verre',
    soin: (s) => (s[2] === 'froid' ? 'k-marine k-arc k-grain' : 'k-corail k-arc'), lieux: 'k-verre', horaires: 'k-plateau-glacier', confreres: 'k-marine k-arc k-grain', pied: 'fx fx-grain grain-marine',
    cta: 'bf-marine', cta2: 'bf-verre', dock: '', menu: 'background:#0a2463;color:#eef2f8', menuCta: 'bf-corail', barre: 'nav',
    ingredients: ['Logo ours', 'Fond B marine', 'Fond G pointillé marine', 'Carte A', 'Carte C glacier', 'Carte H marine', 'Carte G', 'Nav D + E'] },
];

const ico = (n) => `<i data-i="${n}"></i>`;
function carteSoin(p, s, i) {
  const st = p.soinStyle ? ` style="${p.soinStyle(s, i)}"` : '';
  if (p.liste) {
    const fond = s[2] === 'froid' ? 'linear-gradient(170deg,#0d6074,#35a8bb)' : 'linear-gradient(170deg,#f47a3a,#f3a6a0)';
    return `<div class="k ${p.soin(s, i)}"><span class="pastille" style="background:${fond}">${ico(s[0])}</span><h5>${s[1]}</h5></div>`;
  }
  return `<div class="k ${p.soin(s, i)}"${st}>${ico(s[0])}<h5>${s[1]}</h5></div>`;
}
const semaine = `<div class="semaine"><div class="jours"><span>LUN</span><span>MAR</span><span>MER</span><span>JEU</span><span>VEN</span><span class="ferme">SAM</span><span class="ferme">DIM</span></div><div class="dates"><span><b class="auj">7</b></span><span>8</span><span>9</span><span>10</span><span>11</span><span class="ferme">12</span><span class="ferme">13</span></div></div>`;
const dock = (p, ici = 0) => `<div class="pg-dock ${p.dock}">${[['maison', 'Accueil'], ['dent', 'Soins'], ['lieu', 'Lieux'], ['menu', 'Menu']].map(([n, t], i) => `<span class="${i === ici ? 'ici' : ''}" title="${t}">${ico(n)}</span>`).join('')}<span class="rdv">${ico('calendrier')}Rendez-vous</span></div>`;
const docTel = (p) => `<div class="pg-dock ${p.dock}">${['maison', 'dent', 'lieu', 'menu'].map((n, i) => `<span class="${i === 0 ? 'ici' : ''}">${ico(n)}</span>`).join('')}<span class="rdv" style="min-width:56px">${ico('calendrier')}</span></div>`;
const classe = (p) => (p.nuit ? 'nuit' : p.chaud ? 'chaud' : '');

function barre(p) {
  const nav = p.barre === 'nav' ? '<nav><a class="ici" href="#a">Accueil</a><a href="#a">Les soins</a><a href="#a">Les lieux</a><a href="#a">Confrères</a><a href="#a">Articles</a></nav>' : '<nav><span class="mono" style="color:inherit;opacity:.6">FR / EN</span></nav>';
  return `<div class="pg-barre"><img class="logo-ours" src="../public/logo/ours-masque.webp" alt="" onerror="this.remove()" /><span class="nom">Dr Paul Fournier<small>Chirurgie orale · implants</small></span>${nav}<span class="rond" title="Menu plein écran">${ico('menu')}</span></div>`;
}

function accueil(p) {
  return `<div class="pg ${p.page} ${classe(p)}">
    ${barre(p)}
    <section class="pg-heros ${p.heros}" style="color:${p.herosTexte}">
      <div><span class="pg-fil">Clermont-Ferrand · Brioude</span><h1>Chirurgie orale et implants</h1><p>Des soins posés, expliqués et suivis, au cabinet ou à la clinique.</p>
        <div class="actions"><a class="bf ${p.cta}" href="#a">Prendre rendez-vous</a><a class="bf ${p.cta2}" href="#a">Adresser un patient</a></div></div>
      <div class="cote"><div class="k ${p.herosCote}"><span class="mono">Cabinet de Jaude</span><h5>8 rue Maréchal Foch, Clermont-Ferrand</h5><p>04 73 75 80 58</p></div>
        <div class="k ${p.herosCote}"><span class="mono">Cabinet de Brioude</span><h5>40 avenue Léon Blum, Brioude</h5><p>04 71 50 25 20</p></div></div>
    </section>
    <div class="pg-titre"><h2>Les soins</h2><span class="pg-fil">8 pratiques</span></div>
    <div class="pg-soins ${p.liste ? 'liste' : ''}">${SOINS.map((s, i) => carteSoin(p, s, i)).join('')}</div>
    <div class="pg-bande">
      <div class="pg-lieux">${[['Cabinet de Jaude', '8 rue Maréchal Foch, 63000 Clermont-Ferrand', '04 73 75 80 58'], ['Cabinet de Brioude', '40 avenue Léon Blum, 43100 Brioude', '04 71 50 25 20'], ['La clinique', 'Interventions sous anesthésie générale', '04 73 75 80 58']].map(([t, a, n]) => `<div class="k ${p.lieux}"><h5>${t}</h5><p>${a}</p><a href="#a">${n}</a></div>`).join('')}</div>
      <div class="k ${p.horaires} pg-horaires"><span class="mono">Horaires · à confirmer</span>${semaine}<p>Les horaires de chaque lieu seront donnés par le cabinet.</p></div>
    </div>
    <section class="k ${p.confreres} pg-confreres"><div style="flex:1"><span class="mono">Pour les confrères</span><h3>Adresser un patient au Dr Fournier</h3></div><a class="bf bf-blanc" href="#a">Adresser un patient</a></section>
    <footer class="pg-pied ${p.pied}" style="color:${p.nuit || /nuit|lagon|marine/.test(p.pied) ? '#eaf3f4' : 'inherit'}"><span class="geant" style="display:flex;align-items:end;gap:18px"><img class="logo-ours" src="../public/logo/ours-masque.webp" alt="" onerror="this.remove()" /><span>Paul<br />Fournier</span></span><div><span class="mono">Jaude</span><br />04 73 75 80 58</div><div><span class="mono">Brioude</span><br />04 71 50 25 20</div><div><span class="mono">Clinique</span><br />Anesthésie générale</div></footer>
    ${dock(p)}
  </div>`;
}

function telDock(p) {
  return `<div class="tel ${p.page} ${classe(p)}">
    <div class="pg-barre"><img class="logo-ours" style="height:40px" src="../public/logo/ours-masque.webp" alt="" onerror="this.remove()" /><span class="nom">Dr Fournier<small>Chirurgie orale</small></span><span class="rond">${ico('menu')}</span></div>
    <div class="heros-tel ${p.heros}" style="color:${p.herosTexte}"><span class="pg-fil">Clermont-Ferrand · Brioude</span><h1>Chirurgie orale et implants</h1><a class="bf ${p.cta}" href="#a">Prendre rendez-vous</a></div>
    <div class="duo">${carteSoin(p, SOINS[0], 0)}${carteSoin(p, SOINS[7], 7)}</div>
    <div class="k ${p.lieux}" style="width:auto;min-height:0"><h5>Cabinet de Jaude</h5><p>04 73 75 80 58</p></div>
    ${docTel(p)}
  </div>`;
}

function telMenu(p) {
  return `<div class="tel ${p.page} ${classe(p)}"><div class="tel-menu" style="${p.menu}">
    <div class="haut"><span class="nom" style="font-weight:700">Menu</span><span class="b b-rond" style="width:46px;min-height:46px;box-shadow:0 0 0 8px rgba(255,255,255,.15)">${ico('fermer')}</span></div>
    <a class="ici" href="#a">Accueil</a><a href="#a">Les soins</a><a href="#a">Les lieux</a><a href="#a">L’équipe</a><a href="#a">Confrères</a><a href="#a">Articles</a>
    <div class="pied-menu"><a class="bf ${p.menuCta}" href="#a">Prendre rendez-vous</a><span class="mono" style="color:inherit;opacity:.65">04 73 75 80 58 · FR / EN</span></div>
  </div></div>`;
}

const conteneur = document.querySelector('[data-propositions]');
if (conteneur) conteneur.innerHTML = PROPOSITIONS.map((p) => `
  <article class="option" data-option="assemblage-${p.id}">
    <div class="scene" style="padding:24px;background:#e4e4e1">
      <div class="assemblage"><div class="cadre"><div class="zoom" data-largeur="1280">${accueil(p)}</div></div>
        <div class="cadre-tel"><div class="zoom" data-largeur="390">${telDock(p)}</div></div>
        <div class="cadre-tel"><div class="zoom" data-largeur="390">${telMenu(p)}</div></div></div>
    </div>
    <div class="legende"><span class="lettre">${p.l}</span><h3>${p.nom}</h3><p>${p.pitch}</p><div class="ingredients">${p.ingredients.map((x) => `<span>${x}</span>`).join('')}</div><button class="garder" type="button">Je garde</button></div>
  </article>`).join('');

// pages intérieures, dans la recette « Équilibre » (la plus polyvalente) : une pratique froide, une page chaude, la page des confrères
const EQ = PROPOSITIONS[0];
const INTERIEURES = [
  { id: 'pratique', l: 'A', nom: 'Une pratique : les implants', pitch: 'Une pratique « froide » : bandeau dégradé lagon, parcours en fil vertical, plateau pour les questions pratiques.',
    html: `<div class="pg ${EQ.page}">${barre(EQ)}
      <section class="pg-heros k-lagon k-arc" style="min-height:360px;color:#fff;grid-template-columns:1.4fr 1fr"><div><span class="pg-fil">Les soins · 01</span><h1>Les implants</h1><p>Remplacer une dent perdue par une racine en titane et une couronne.</p></div><div class="cote"><div class="k k-verre"><span class="mono">Où</span><h5>Cabinet de Jaude ou clinique</h5></div></div></section>
      <div class="pg-deux"><div class="pg-texte"><h2>Comment se passe la pose</h2><p>Texte de la page pratique, repris du site actuel.</p><h2>Les étapes</h2><div class="etapes-v"><div><b>01</b><div><h5>Consultation</h5><p>On écoute, on examine.</p></div></div><div class="ici"><b>02</b><div><h5>Examen 3D</h5><p>Le scanner prépare le geste.</p></div></div><div><b>03</b><div><h5>Intervention</h5><p>Au cabinet ou à la clinique.</p></div></div><div><b>04</b><div><h5>Suivi</h5><p>Contrôles et conseils.</p></div></div></div></div>
        <div style="display:grid;gap:14px"><div class="k k-plateau" style="width:auto"><span class="mono">Questions fréquentes</span><h5>Est-ce douloureux ?</h5><h5>Combien de temps ?</h5><h5>Quel suivi ?</h5></div><div class="k k-corail k-arc" style="width:auto"><span class="mono">Si vous êtes anxieux</span><h5>L’anesthésie générale</h5></div></div></div>
      ${dock(EQ, 1)}</div>` },
  { id: 'equipe', l: 'B', nom: 'Une page chaude : l’équipe', pitch: 'La page de l’accueil humain bascule dans l’aube : grain aube en tête, verre teinté, portraits ronds (initiales en attendant les photos).',
    html: `<div class="pg fx maille-aube chaud">${barre(EQ)}
      <section class="pg-heros fx fx-grain grain-aube" style="min-height:340px;grid-template-columns:1fr"><div><span class="pg-fil">Le cabinet</span><h1>L’équipe</h1><p>Trois personnes pour vous accueillir à Clermont-Ferrand et à Brioude.</p></div></section>
      <div class="pg-soins" style="grid-template-columns:repeat(3,1fr)">${[['PF', 'Dr Paul Fournier'], ['ÉG', 'Élodie Galtier'], ['A', 'Alexandrine']].map(([i, n]) => `<div class="k k-verre-aube" style="align-items:center;text-align:center;gap:16px;min-height:280px;justify-content:center"><div class="portrait" style="width:120px;height:120px;font-size:34px">${i}</div><h5>${n}</h5><span class="mono">Rôle à compléter</span></div>`).join('')}</div>
      ${dock({ ...EQ, dock: 'chaud' }, 0)}</div>` },
  { id: 'confreres', l: 'C', nom: 'La page des confrères', pitch: 'Le dégradé croisé (lagon vers pêche) pour la tête, un formulaire en plateaux creusés dans une carte en verre, le numéro direct en grand.',
    html: `<div class="pg ${EQ.page}">${barre(EQ)}
      <section class="pg-heros k-croise k-arc" style="min-height:340px;color:#fff;grid-template-columns:1fr"><div><span class="pg-fil">Confrères</span><h1>Adresser un patient</h1><p>Un formulaire court, ou un appel direct.</p></div></section>
      <div class="pg-deux"><div class="k k-verre" style="width:auto;padding:30px"><span class="mono">Formulaire · maquette, rien n’est envoyé</span><div class="pg-form"><label>Patient<span class="creux">Nom et prénom</span></label><label>Motif<span class="creux">Implant, sagesse, os…</span></label><label>Lieu<span class="segmente noir" style="justify-self:start"><button type="button" aria-pressed="true">Jaude</button><button type="button" aria-pressed="false">Brioude</button><button type="button" aria-pressed="false">Clinique</button></span></label><a class="bf bf-encre" href="#a" style="justify-self:start">Adresser</a></div></div>
        <div class="k k-plateau" style="width:auto;min-height:300px"><span class="mono">Ligne directe</span><h5 style="font-size:34px;letter-spacing:-.03em">04 73 75 80 58</h5><p>Cabinet de Jaude</p></div></div>
      ${dock(EQ, 3)}</div>` },
];
const ci = document.querySelector('[data-interieures]');
if (ci) ci.innerHTML = INTERIEURES.map((x) => `
  <article class="option" data-option="page-${x.id}"><div class="scene" style="padding:24px;background:#e4e4e1"><div class="cadre"><div class="zoom" data-largeur="1280">${x.html}</div></div></div>
    <div class="legende"><span class="lettre">${x.l}</span><h3>${x.nom}</h3><p>${x.pitch}</p><button class="garder" type="button">Je garde</button></div></article>`).join('');

// les pages sont dessinées à leur vraie taille, puis réduites pour tenir dans leur cadre
const ajuste = (z) => { z.style.zoom = z.parentElement.clientWidth / Number(z.dataset.largeur); };
const ro = new ResizeObserver((es) => es.forEach((e) => { const z = e.target.querySelector(':scope > .zoom'); if (z) ajuste(z); }));
document.querySelectorAll('.zoom').forEach((z) => { ajuste(z); ro.observe(z.parentElement); });
