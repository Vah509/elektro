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
 * Для кожного типу n найновіших робіт. Спершу беруться роботи, яких ще немає в інших групах
 * (щоб на сторінці не повторювались одні й ті самі посилання), якщо їх бракує — доповнюємо повторами.
 */
export async function latestByTypes(types: string[], n = 3): Promise<{ type: string; works: Work[] }[]> {
  const all = await getWorksSorted();
  const used = new Set<string>();
  return types.map((type) => {
    const ofType = all.filter(w => w.data.types.includes(type));
    const fresh  = ofType.filter(w => !used.has(w.slug));
    const picked = fresh.slice(0, n);
    if (picked.length < n) {
      for (const w of ofType) {
        if (picked.length >= n) break;
        if (!picked.includes(w)) picked.push(w);
      }
    }
    picked.forEach(w => used.add(w.slug));
    return { type, works: picked };
  });
}
