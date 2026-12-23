# Hopla Lab

Site du laboratoire de tirage photo Hopla Lab, fait avec Next.js et Tailwind CSS.

## Lancer le site

```sh
npm install
npm run dev
```

## Modifier le contenu

- `content/pages/` : une page par fichier. `tirages/argentique.md` donne l'adresse `/tirages/argentique/`.
- `content/data/config.json` : menu, pied de page, coordonnées, réseaux sociaux.
- `content/data/style.json` : couleurs et typographies.
- `public/images/` : images.

Les textes entre crochets, les prix à `00 €` et les délais à `00 jours` sont provisoires.

## Référencement

Chaque page a en tête un titre (`metaTitle`) et un texte (`metaDescription`) pour Google.
`noindex: true` garde une page hors de Google et du plan du site. C'est le cas de `tarifs.md` et de
`mentions-legales.md` tant qu'elles sont provisoires : retirer la ligne une fois les vrais contenus en place.

Le plan du site (`sitemap.xml`) se génère tout seul et suit l'adresse du site, domaine personnalisé compris.

Quand le local d'Avallon a une adresse, la mettre à jour dans :

- `content/data/config.json` : `business.address` (lue par Google) et `footer.contacts.address`
- `content/pages/` : `index.md`, `avallon.md`, `le-labo.md`, `tarifs.md`, `tirages/exposition.md` et `mentions-legales.md`

## Formulaire de contact

Le site n'a pas de serveur : le formulaire prépare un email dans la messagerie du visiteur.
L'adresse et l'objet se règlent dans `content/pages/contact.md`.

## Mettre en ligne

Chaque changement sur `main` met le site en ligne sur GitHub Pages (`.github/workflows/pages.yml`).
Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions ».
Après l'ajout d'un domaine personnalisé, relancer ce workflow depuis l'onglet Actions.

Pour un autre hébergeur :

`SITE_URL=https://mon-domaine.fr npm run build` génère un site statique dans `out/`, à déposer chez n'importe quel
hébergeur. `SITE_URL` est l'adresse publique, donnée à Google.
Pour une adresse avec sous-dossier, comme `renardpal.github.io/atelierhopla` :

```sh
BASE_PATH=/atelierhopla SITE_URL=https://renardpal.github.io/atelierhopla npm run build
```
