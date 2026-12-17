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

/**
 * Для кожного типу n найновіших робіт. Типи з найменшою кількістю робіт обробляються першими
 * і забирають свої роботи, щоб одна робота не повторювалась у двох групах; якщо унікальних
 * бракує — група доповнюється повторами. Порядок груп у результаті збігається з порядком types.
 */
export async function latestByTypes(types: string[], n = 3): Promise<{ type: string; works: Work[] }[]> {
  const all = await getWorksSorted();
  const ofType = (type: string) => all.filter(w => w.data.types.includes(type));
  const order  = [...types].sort((a, b) => ofType(a).length - ofType(b).length);
  const used   = new Set<string>();
  const result: Record<string, Work[]> = {};
  for (const type of order) {
    const list   = ofType(type);
    const picked = list.filter(w => !used.has(w.slug)).slice(0, n);
    for (const w of list) {
      if (picked.length >= n) break;
      if (!picked.includes(w)) picked.push(w);
    }
    picked.forEach(w => used.add(w.slug));
    result[type] = picked;
  }
  return types.map(type => ({ type, works: result[type] ?? [] }));
}
