'use client';

import { useEffect } from 'react';

/*
 * Scroll-driven parallax for the TecFast surface — Amir's sections drift as
 * they pass through the viewport. This mounts once, finds every [data-sp]
 * element, and on scroll writes a normalised progress value (-1 … 1, where 0
 * is screen-centre) into its `--sp` custom property. The stylesheet turns
 * that into a translateY, so the heavy lifting stays in CSS/compositor.
 *
 * Purely additive and cheap: one rAF-throttled scroll listener, reads only
 * getBoundingClientRect. Honours reduced-motion and the global pause hook
 * (html[data-tf-paused]) by leaving `--sp` at 0.
 */
export function ScrollFX() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-sp]'));
    if (!els.length) return;

    let raf = 0;
    const paused = () =>
      mq.matches || document.documentElement.hasAttribute('data-tf-paused');

    const reset = () => els.forEach((el) => el.style.setProperty('--sp', '0'));

    const update = () => {
      raf = 0;
      if (paused()) { reset(); return; }
      const vh = window.innerHeight || 1;
      const mid = vh / 2;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        const centre = r.top + r.height / 2;
        const sp = Math.max(-1, Math.min(1, (centre - mid) / vh));
        el.style.setProperty('--sp', sp.toFixed(3));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
