import { useRouter } from 'next/router';

/** Valeur d'aria-current pour un lien du menu : sa page est ouverte ('page'), ou une de ses sous-pages ('true'). */
export function useAriaCurrent(url: string): 'page' | 'true' | undefined {
    const withoutSlash = (path: string) => path.replace(/\/$/, '');
    const current = withoutSlash(useRouter().asPath.split(/[?#]/)[0]);
    const target = withoutSlash(url);

    if (current === target) return 'page';
    if (target && current.startsWith(target + '/')) return 'true';
    return undefined;
}
