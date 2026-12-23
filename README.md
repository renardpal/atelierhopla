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
- `public/images/` : images. Celles du dossier `provisoire/` sont à remplacer par de vraies photos.

Les textes entre crochets, les prix à `00 €` et les délais à `00 jours` sont provisoires.

## Formulaire de contact

Le site n'a pas de serveur : le formulaire prépare un email dans la messagerie du visiteur.
L'adresse et l'objet se règlent dans `content/pages/contact.md`.

## Mettre en ligne

Chaque changement sur `main` met le site en ligne sur GitHub Pages (`.github/workflows/pages.yml`).
Dans les réglages du dépôt, la source de Pages doit être « GitHub Actions ».
Après l'ajout d'un domaine personnalisé, relancer ce workflow depuis l'onglet Actions.

Pour un autre hébergeur :

`npm run build` génère un site statique dans `out/`, à déposer chez n'importe quel hébergeur.
Pour une adresse avec sous-dossier, comme `renardpal.github.io/atelierhopla` :

```sh
BASE_PATH=/atelierhopla npm run build
```
