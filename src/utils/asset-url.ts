/** Adresse d'un fichier de public/, valable aussi quand le site est dans un sous-dossier. */
export function assetUrl(url: string): string {
    return url.startsWith('/') ? `${process.env.basePath}${url}` : url;
}
