import { ContentObject, PageProps } from '@/types';
import frontmatter from 'front-matter';
import * as fs from 'fs';
import path from 'path';

const pagesDir = 'content/pages';

function readJson(file: string): ContentObject {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
}

/** Adresses de toutes les pages : content/pages/tirages/index.md devient /tirages. */
function pageFiles(): Record<string, string> {
    const files = fs.readdirSync(pagesDir, { recursive: true }) as string[];
    return Object.fromEntries(
        files
            .filter((file) => file.endsWith('.md'))
            .map((file) => {
                const slug = file
                    .split(path.sep)
                    .join('/')
                    .replace(/\.md$/, '')
                    .replace(/(^|\/)index$/, '');
                return ['/' + slug, path.join(pagesDir, file)];
            })
    );
}

export function allUrlPaths(): string[] {
    return Object.keys(pageFiles());
}

export function globalProps(): PageProps['global'] {
    return {
        site: readJson('content/data/config.json'),
        theme: readJson('content/data/style.json')
    };
}

export function pageProps(urlPath: string): PageProps {
    const { attributes } = frontmatter<ContentObject>(fs.readFileSync(pageFiles()[urlPath], 'utf8'));
    const parentPath = path.posix.dirname(urlPath);
    const parent = parentPath !== '/' && urlPath !== '/' ? pageFiles()[parentPath] : null;
    return {
        ...attributes,
        urlPath,
        // Page au-dessus dans l'arborescence, pour le fil d'Ariane transmis à Google.
        parent: parent
            ? {
                  urlPath: parentPath,
                  title: frontmatter<ContentObject>(fs.readFileSync(parent, 'utf8')).attributes.title
              }
            : null,
        global: globalProps()
    };
}
