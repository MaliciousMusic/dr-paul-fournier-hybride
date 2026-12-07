# Site du Dr Paul Fournier : version hybride

Refonte de décembre 2026, assemblée à partir du cahier de propositions (`cahier/index.html`) et de la fusion (`cahier/fusion.html`),
pistes retenues « Lagon d'abord » et « Marine d'après l'ours » :

- **Le logo** : l'ours marine pointillé (`public/logo/`), toujours posé sur blanc (blanc dans l'en-tête, bleu sur le haut blanc du menu ; le pied de page n'a pas de logo).
- **Matières** : cartes en verre dépoli, plateaux creusés pour les infos pratiques et les champs, dégradés avec grain pour les soins,
  le premier écran, les têtes de page, les appels et le pied. Fond de page maillé très doux.
- **Deux températures** : les soins techniques (implants, os, reconstruction, 3D) d'un côté, ceux du confort et de l'apparence de l'autre
  (`src/data/icones.ts`).
- **Splash** : à la première page vue d'une visite, sur fond blanc, l'ours (`public/logo/ours-splash.webp`) apparaît en poudre, du coin bas gauche vers le coin haut droit, un grain par pixel d'écran ; il ne rejoue pas pendant la visite et ne joue jamais si le système demande moins de mouvement.
- **Navigation** : l'en-tête (logo, langue, bouton menu) et un menu plein écran (un vrai `<dialog>`). Pas de barre en bas.
- **Typo** : Manrope (texte et titres) et Geist Mono (libellés), auto-hébergées. Icônes dessinées pour le cabinet (`src/components/Icone.astro`).
- **Un seul ton**, marine (l'encre du logo). L'en-tête vit dans la première carte, avec l'ours en blanc (un masque CSS,
  `public/logo/ours-masque.webp`) ; au survol il part en poussière du coin bas gauche vers le coin haut droit ; quand on s'en va, la poudre revient se déposer du coin haut gauche vers le coin bas droit. À l'ouverture du menu plein écran, l'ours et le bouton restent en place : le haut du menu devient blanc et l'ours y vire au bleu, le dossier du bouton devient la croix ; ailleurs (favicon) l'ours garde du blanc derrière lui.
- **Accueil** : la première carte englobe le texte et les soins ; elle reste pliée sur le texte ; au clic sur « Prendre rendez-vous » elle se déplie et les cabinets de Jaude et Brioude apparaissent (au téléphone, la clinique s'ajoute en troisième carte, chaque carte en lignes simples) ; les soins forment un
  index de dossiers posés à l'horizontale en pile (ordinateur et téléphone), le titre dans l'onglet ; un premier clic ouvre un dossier et pousse les autres, le second ouvre sa page. Au survol, les traits du bouton menu deviennent un dossier qui s'ouvre (le geste « ouvrir » de l'appli FRAMEWORK).


Version de travail du site vitrine du Dr Paul Fournier, chirurgien-dentiste à Clermont-Ferrand et Brioude.
Le contenu n'est pas validé et le site est fermé aux moteurs de recherche. Les textes peuvent contenir des informations à confirmer.

## Technique

- [Astro](https://astro.build), site statique en français et en anglais
- Hébergement prévu : Cloudflare Pages, avec une petite base D1 pour la liste de diffusion
- Démo publique : GitHub Pages, sans base de données ni formulaire actif

```bash
npm ci
npm run dev
```

`npm run build` construit le site, puis `tools/csp.mjs` calcule la politique de sécurité des scripts.

## Sécurité

- Aucun secret dans ce dépôt : les identifiants passent par les variables de l'hébergeur (`.env`, `.dev.vars` sont ignorés)
- `database_id` dans `wrangler.toml` est un exemple à remplacer au déploiement
- Pour signaler une faille : [formulaire privé de ce dépôt](https://github.com/MaliciousMusic/dr-paul-fournier-hybride/security/advisories/new)

## Droits

Tous droits réservés. Code, textes et images ne sont pas réutilisables sans autorisation.

Seule exception : `public/video/accueil.mp4`, vidéo de démonstration de Pavel Danilyuk ([Pexels](https://www.pexels.com/video/dentists-working-on-a-patient-6192970/)), utilisée sous la licence Pexels et passée en noir et blanc. Les personnes filmées ne sont pas liées au Dr Fournier. Elle sera remplacée par le film du cabinet.

## Pied de page et pages légales

- **Pied de page** : sans cadre, bleu profond d'un bord à l'autre, fondu par le haut. Quatre colonnes : le praticien (titre, orientation, Ordre, RPPS, conventionnement), les lieux, le plan du site, les informations (mentions légales, confidentialité, conditions d'utilisation, numéro d'urgence). En bas : © et « ce site informe, il ne remplace pas une consultation », avec la phrase sur l'accès aux soins.
- **Mentions légales** (`/mentions-legales/`), **Confidentialité** (`/confidentialite/`), **Conditions d'utilisation** (`/conditions/`), en français et en anglais. Restent à donner dans `src/config.ts` : `rpps`, `email`, `statut`, `convention`, `assurance` (une case vide ne s'affiche pas). Textes à faire relire avant la mise en ligne.

## Entrée de la page

Après le splash et au retour du menu, la page entre : les textes (nom, titre, chapô, titre des soins) se posent de gauche à droite dans un dégradé d'opacité, les boutons grandissent, les dossiers montent l'un après l'autre. Classe `html.entree`, posée par l'événement `page-entree` ; rien ne bouge si l'appareil demande moins d'animations.
