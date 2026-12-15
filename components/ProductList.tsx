'use client';

import { useEffect, useState } from 'react';
import { busy } from '@/lib/busy';

export default function ProductList({ beans }: { beans: string[] }) {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    busy(400); // slow on purpose: heavy startup work right after hydration
    const bye = () => console.log('bye');
    window.addEventListener('unload', bye); // slow on purpose: blocks the back/forward cache
    return () => window.removeEventListener('unload', bye);
  }, []);

  const hits = beans.filter((b) => b.toLowerCase().includes(query));

  return (
    <section>
      <input
        id="search"
        placeholder="Filter beans…"
        aria-label="Filter beans"
        value={query}
        onChange={(e) => {
          busy(120); // slow on purpose: heavy work on every keystroke
          setQuery(e.target.value.toLowerCase());
        }}
      />
      <button
        id="add"
        type="button"
        onClick={() => {
          busy(350); // slow on purpose: the count only updates after 350 ms of work
          setCount((c) => c + 1);
        }}
      >
        Add to cart
      </button>
      <span className="cart">
        Cart: <b id="cart">{count}</b>
      </span>
      <ul id="list">
        {hits.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
    </section>
  );
}
