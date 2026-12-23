// Vide si le site est à la racine d'un domaine. `/atelierhopla` pour une adresse du type
// renardpal.github.io/atelierhopla : lancer alors `BASE_PATH=/atelierhopla npm run build`.
const basePath = process.env.BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Site entièrement statique, généré dans out/
    output: 'export',
    basePath,
    env: { basePath },
    trailingSlash: true,
    reactStrictMode: true
};

module.exports = nextConfig;
