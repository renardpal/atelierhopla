import { PageProps } from '@/types';

/** Adresse complète d'une page ou d'un fichier de public/. Les pages finissent par une barre oblique. */
export function absoluteUrl(url: string): string {
    const isFile = /\.\w+$/.test(url);
    return process.env.siteUrl + (isFile || url.endsWith('/') ? url : `${url}/`);
}

/** Données structurées schema.org : le labo, la prestation décrite et le fil d'Ariane. */
export function structuredData(page: PageProps) {
    const { site } = page.global;
    const { address, founder, ...business } = site.business;
    const businessId = absoluteUrl('/') + '#labo';
    const url = absoluteUrl(page.urlPath);

    const graph: object[] = [
        {
            '@type': 'LocalBusiness',
            '@id': businessId,
            ...business,
            url: absoluteUrl('/'),
            image: absoluteUrl(site.shareImage),
            address: { '@type': 'PostalAddress', ...address },
            founder: { '@type': 'Person', ...founder }
        }
    ];
    if (page.service) {
        graph.push({
            '@type': 'Service',
            name: page.service,
            description: page.metaDescription,
            url,
            provider: { '@id': businessId },
            areaServed: business.areaServed
        });
    }
    if (page.urlPath !== '/') {
        const trail = [{ urlPath: '/', title: 'Accueil' }, page.parent, page].filter(Boolean);
        graph.push({
            '@type': 'BreadcrumbList',
            itemListElement: trail.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: item.title,
                item: absoluteUrl(item.urlPath)
            }))
        });
    }
    return { '@context': 'https://schema.org', '@graph': graph };
}
