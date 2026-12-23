import { ContentObject } from '@/types';

/** Transforme content/data/style.json en variables CSS : `fontBody` devient `--theme-font-body`. */
export function generateGlobalCssVariables({ type, ...theme }: ContentObject): string {
    return Object.entries(theme)
        .map(([key, value]) => `--theme-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value};`)
        .join('\n');
}
