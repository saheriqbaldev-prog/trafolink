import Head from 'expo-router/head';

import seo from '@/data/seo.json';
import { SITE_NAME } from '@/data/site';

type Entry = { title: string; description: string };
const table = seo as Record<string, Entry>;

export function fullTitle(path: string) {
  const entry = table[path];
  if (!entry) return SITE_NAME;
  return path === '/' ? entry.title : `${entry.title} | ${SITE_NAME}`;
}

// Keeps the browser tab title right while moving between pages on the web.
// The search and share tags (description, canonical, Open Graph) are written into each
// exported HTML page by scripts/prepare-pages.js from the same src/data/seo.json.
export function Seo({ path }: { path: string }) {
  return (
    <Head>
      <title>{fullTitle(path)}</title>
    </Head>
  );
}
