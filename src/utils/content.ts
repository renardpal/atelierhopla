// src/utils/content.ts
import { PAGE_MODEL_NAMES, PageModelType } from '@/types/generated';
import frontmatter from 'front-matter';
import fs from 'fs';
import glob from 'glob';
import path from 'path';

const CONTENT_DIR = path.join(process.cwd(), 'content');

export function getAllContentFiles(): string[] {
  return glob.sync(`${CONTENT_DIR}/**/*.md`);
}

export function getContent(filePath: string): PageModelType {
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { attributes, body } = frontmatter<{ modelName: string }>(raw);

  // Vérification rapide pour s'assurer que c'est bien un PageModelType
  if (!attributes || !attributes.modelName || !PAGE_MODEL_NAMES.includes(attributes.modelName)) {
    throw new Error(`Fichier de contenu invalide: ${filePath}`);
  }

  // On caste en PageModelType
  return {
    ...attributes,
    body,
  } as PageModelType;
}

export const allContent: PageModelType[] = getAllContentFiles().map(file =>
  getContent(file)
);