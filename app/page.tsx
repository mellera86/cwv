import { Suspense } from 'react';
import { getStorefront } from '@/lib/data';
import Promo from '@/components/Promo';
import Hero from '@/components/Hero';
import ProductList from '@/components/ProductList';

export default function Home() {
  return (
    <Suspense fallback={<div className="hero-skeleton" />}>
      <Storefront />
    </Suspense>
  );
}

async function Storefront() {
  const data = await getStorefront();
  return (
    <>
      <Promo text={data.promo} />
      <Hero headline={data.headline} />
      <main className="shop">
        {/* Slow on purpose: a 5 MB image with no width/height */}
        <img src="/hero.jpg" className="thumb" alt="Fresh beans" />
        <ProductList beans={data.beans} />
      </main>
    </>
  );
}
