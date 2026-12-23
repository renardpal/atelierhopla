// Écrit out/sitemap.xml et out/robots.txt à partir des pages générées.
// Les pages en `noindex` n'ont pas de lien canonique : elles sont donc laissées de côté.
import fs from 'node:fs';
import path from 'node:path';

const urls = fs
    .readdirSync('out', { recursive: true })
    .filter((file) => path.basename(file) === 'index.html')
    .map((file) => fs.readFileSync(path.join('out', file), 'utf8').match(/<link rel="canonical" href="([^"]+)"/)?.[1])
    .filter(Boolean)
    .sort();

if (urls.length === 0) {
    throw new Error('Aucune page à mettre dans le plan du site.');
}

const entries = urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
fs.writeFileSync(
    'out/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`
);

// L'accueil est l'adresse la plus courte. Google ne lit robots.txt qu'à la racine d'un domaine.
const home = urls.reduce((a, b) => (a.length <= b.length ? a : b));
fs.writeFileSync('out/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${home}sitemap.xml\n`);
