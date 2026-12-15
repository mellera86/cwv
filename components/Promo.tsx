'use client';

import { useEffect, useState } from 'react';

export default function Promo({ text }: { text: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Slow on purpose: the banner appears late and pushes everything down
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  if (!show) return null;
  return (
    <div className="promo">
      {text}
      <br />
      Use code TRAIL at checkout
    </div>
  );
}
