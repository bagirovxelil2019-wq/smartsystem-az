'use client';

import { useEffect, useRef, useState } from 'react';

// Ekrana girəndə yumşaq görünmə effekti.
//
// VACİB: element SERVERDƏ GÖRÜNƏN halda render olunur. Yəni JavaScript
// yüklənməsə, gec yüklənsə və ya bloklansa belə bütün kontent yerindədir.
// Animasiya yalnız JS işə düşəndən sonra və yalnız ekrandan aşağıda qalan
// elementlərə tətbiq olunur — yuxarıdakı kontent sayfa açılan kimi görünür,
// yanıb-sönmə olmur.
export default function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [state, setState] = useState('static'); // static | hidden | shown

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // İstifadəçi hərəkət azaldılmasını seçibsə animasiya yoxdur
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    // Element artıq ekrandadırsa olduğu kimi qalsın
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) return;

    setState('hidden');

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState('shown');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const motion =
    state === 'hidden'
      ? 'translate-y-5 opacity-0'
      : state === 'shown'
        ? 'translate-y-0 opacity-100'
        : '';

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${motion}`}
      style={state === 'static' ? undefined : { transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
