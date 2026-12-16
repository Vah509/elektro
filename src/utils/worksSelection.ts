// src/utils/worksSelection.ts
// Вибірка виконаних робіт для блоків на головній, сторінках послуг та електромонтажу.
// Усе рахується на етапі білда; нова картка потрапляє у блоки автоматично за датою.
import { getCollection } from 'astro:content';
import type { CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'vykonani-roboty'>;

const byDateDesc = (a: Work, b: Work) =>
  new Date(b.data.date).getTime() - new Date(a.data.date).getTime();

/** Усі роботи, найновіші першими. */
export async function getWorksSorted(): Promise<Work[]> {
  const all = await getCollection('vykonani-roboty');
  return all.sort(byDateDesc);
}

/** Роботи, у яких серед types є заданий тип. */
export async function worksByType(type: string): Promise<Work[]> {
  const all = await getWorksSorted();
  return all.filter(w => w.data.types.includes(type));
}

/** Роботи, у яких заданий тип є єдиним (без інших типів). */
export async function worksOnlyType(type: string): Promise<Work[]> {
  const all = await getWorksSorted();
  return all.filter(w => w.data.types.length === 1 && w.data.types[0] === type);
}

/** n найновіших робіт, не більше maxPerType з одним першим типом. */
export async function latestMixed(n = 6, maxPerType = 2): Promise<Work[]> {
  const all = await getWorksSorted();
  const used: Record<string, number> = {};
  const picked: Work[] = [];
  for (const w of all) {
    const key = w.data.types[0] ?? '';
    if ((used[key] ?? 0) >= maxPerType) continue;
    used[key] = (used[key] ?? 0) + 1;
    picked.push(w);
    if (picked.length === n) break;
  }
  return picked;
}
