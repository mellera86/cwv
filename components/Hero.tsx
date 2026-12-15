'use client';

import { useEffect, useRef } from 'react';

export default function Hero({ headline }: { headline: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    // Slow on purpose: the LCP image is only discovered after JavaScript runs
    const t = setTimeout(() => {
      if (ref.current) ref.current.style.backgroundImage = 'url(/hero.jpg)';
    }, 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero" ref={ref}>
      <h1>{headline}</h1>
    </section>
  );
}
