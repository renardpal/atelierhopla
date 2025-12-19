// src/utils/content.ts

import { PAGE_MODEL_NAMES, PageModelType } from '@/types/generated';
import frontmatter from 'front-matter';
import fs from 'fs';
import glob from 'glob';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content');

// Récupérer tous les fichiers Markdown
export function getAllContentFiles(): string[] {
  return glob.sync(`${CONTENT_DIR}/**/*.md`);
}

// Lire un fichier et extraire front-matter + contenu
export function getContent(filePath: string) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { attributes, body } = frontmatter(raw);
  return { attributes, body };
}

// Récupérer tout le contenu, filtré par PAGE_MODEL_NAMES si nécessaire
export const allContent: PageModelType[] = getAllContentFiles()
  .map(file => getContent(file))
  .filter(content => content.attributes?.modelName && PAGE_MODEL_NAMES.includes(content.attributes.modelName));