import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n/ui';

export type Picture = CollectionEntry<'galleries'>['data']['en'][number];

const CDN = 'https://cdn.revoria-limited.com/Kit-Media';

// A desktop picture also exists 800 pixels wide, for phones and for the cards of the catalog.
export function pictureSources(slug: string, picture: Picture) {
  const base = `${CDN}/${slug}/gallery/${picture.file}`;
  return picture.kind === 'desktop'
    ? { src: `${base}.webp`, small: `${base}-800.webp`, srcset: `${base}-800.webp 800w, ${base}.webp 1920w`, width: 1920, height: 1200 }
    : { src: `${base}.webp`, small: `${base}.webp`, srcset: undefined, width: 780, height: 1688 };
}

export interface CardFacts {
  picture?: string;
  lead?: string;
  audience?: string[];
}

// What the cards of the catalog show, by demo. A demo without its own texts or pictures is not in here.
export async function cardFacts(lang: Lang): Promise<Map<string, CardFacts>> {
  const facts = new Map<string, CardFacts>();
  for (const { id, data } of await getCollection('details')) {
    facts.set(id, { lead: data[lang].lead, audience: data[lang].audience });
  }
  for (const { id, data } of await getCollection('galleries')) {
    const front = data[lang].find((picture) => picture.kind === 'desktop');
    if (front) facts.set(id, { ...facts.get(id), picture: pictureSources(id, front).small });
  }
  return facts;
}
