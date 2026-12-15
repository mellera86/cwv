import { connection } from 'next/server';
import { sleep } from './busy';

const DELAY_MS = Number(process.env.DELAY_MS ?? 800);
const ORIGINS = ['Ethiopia', 'Colombia', 'Kenya', 'Brazil'];

export type Storefront = { headline: string; promo: string; beans: string[] };

// Pretend this is a slow backend: a database or CMS call that takes DELAY_MS.
export async function getStorefront(): Promise<Storefront> {
  await connection(); // slow on purpose: runs on every request, nothing is cached
  await sleep(DELAY_MS);
  return {
    headline: 'Small-batch coffee, roasted this morning',
    promo: 'Free shipping over $30 →',
    beans: Array.from({ length: 3000 }, (_, i) => `Bean #${i} · ${ORIGINS[i % 4]}`),
  };
}
