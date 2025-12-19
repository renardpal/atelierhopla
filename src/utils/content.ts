// src/utils/content.ts

import { PAGE_MODEL_NAMES, PageModelType } from '@/types/generated';
import frontmatter from 'front-matter';
import fs from 'fs';
import glob from 'glob';
import path from 'path';

// Dossier où sont tes fichiers Markdown ou contenu CMS
const CONTENT_DIR = path.join(process.cwd(), 'content');

// Fonction pour récupérer tous les fichiers Markdown
export function getAllContentFiles() {
  const files = glob.sync(`${CONTENT_DIR}/**/*.md`);
  return files;
}

// Fonction pour lire un fichier et extraire le front-matter et le contenu
export function getContent(filePath: string) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { attributes, body } = frontmatter(raw);
  return { attributes, body };
}

// Exemple : récupérer tout le contenu de type page
export function getAllPages(): PageModelType[] {
  const files = getAllContentFiles().filter(file =>
    PAGE_MODEL_NAMES.includes(path.basename(file, '.md'))
  );

  return files.map(file => getContent(file)) as PageModelType[];
}