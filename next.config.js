// Vide si le site est à la racine d'un domaine. `/atelierhopla` pour une adresse du type
// renardpal.github.io/atelierhopla : lancer alors `BASE_PATH=/atelierhopla npm run build`.
const basePath = process.env.BASE_PATH || '';

// Adresse publique du site, pour les liens canoniques, le plan du site et les partages.
// La mise en ligne GitHub Pages la fournit, domaine personnalisé compris.
const siteUrl = (process.env.SITE_URL || `http://localhost:3000${basePath}`)
    .replace(/\/$/, '')
    .replace(/^http:\/\/(?!localhost)/, 'https://');

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Site entièrement statique, généré dans out/
    output: 'export',
    basePath,
    env: { basePath, siteUrl },
    trailingSlash: true,
    reactStrictMode: true
};

module.exports = nextConfig;
