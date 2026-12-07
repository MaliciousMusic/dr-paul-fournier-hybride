# Site du Dr Paul Fournier : version hybride

Nouvelle version du site, qui fond le noir et blanc du site d'origine (`dr-paul-fournier-site`) dans la charte v2 de FRAMEWORK
(décisions D7 et D8 de `bikecad-framework/docs/COMPOSANTS-UI.md`) :

- **De FRAMEWORK** : surfaces plates en trois paliers (creux, posé, relevé), grain au pixel, rayons 9 / 14 / 20, retrait de 10 px,
  une seule action principale par écran, navigation en segments dans un puits, lueur de « choisi » qui monte du bas
  (`src/scripts/lueur.js`, repris de `bikecad-framework/src/lueur.js`), IBM Plex Sans pour le texte, Oxanium SemiBold pour les titres et les libellés (comme le site de FRAMEWORK).
- **Du site de Paul** : titres qui remplissent leur boîte, règle de carte, bandeau des
  pratiques à tirer, courbes de niveau devenues un fond de vagues de lumière animées derrière les cartes (`src/scripts/vagues.js`), logo dont la vis se revisse, ouverture de l'implant, retour haptique.
- **Trois thèmes**, au choix dans l'en-tête et gardés pour la visite suivante : **blanc** (par défaut, nappes graphite), **bleu clair**
  (turquoise lumineux, fonds unis sans grain) et **noir** (jetons de FRAMEWORK tels quels, nappes blanches). Le pied de page est noir dans les trois.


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
