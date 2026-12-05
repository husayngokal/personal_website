'use client';

import { useEffect, useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';

/*
 * Hero carousel — the browser-framed screenshot in the hero stage cycles
 * through the studio's applications (Datum → Slipwise → MPIE → Kedge → Risk
 * Matrix → ADOMS Endorsements) with a soft slide/crossfade, and a floating
 * label chip + progress dots track the current one. Auto-advance pauses when
 * the visitor turns motion off (html[data-tf-paused]) and does not run under
 * prefers-reduced-motion.
 */
const BRAND = '/tecfast/brand';
const SHOTS = '/tecfast/shots';

type Slide = { src: string; name: string; cat: string; logo?: string; initials?: string };

const SLIDES: Slide[] = [
  { src: `${SHOTS}/datum.webp`, name: 'Datum', cat: 'Marine survey platform', logo: `${BRAND}/datum.png` },
  { src: `${SHOTS}/slipwise.webp`, name: 'Slipwise', cat: 'War-risk underwriting', logo: `${BRAND}/slipwise/slipwise-mark.png` },
  { src: `${SHOTS}/mpie.webp`, name: 'MPIE', cat: 'Customs enforcement', logo: `${BRAND}/mpie.svg` },
  { src: `${SHOTS}/kedge.webp`, name: 'Kedge', cat: 'Spread-mooring analysis', logo: `${BRAND}/kedge.png` },
  { src: `${SHOTS}/risk.webp`, name: 'Risk Matrix Portal', cat: 'Due-diligence scoring', initials: 'RM' },
  { src: `${SHOTS}/endorsements.webp`, name: 'ADOMS Endorsements', cat: 'Flag-State AI', logo: `${BRAND}/adoms.jpeg` },
];

export function HeroCarousel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (document.documentElement.hasAttribute('data-tf-paused')) return;
      setIdx((i) => (i + 1) % SLIDES.length);
    }, 3400);
    return () => window.clearInterval(t);
  }, []);

  const cur = SLIDES[idx];

  return (
    <>
      {/* floating label chip, tracks the current app */}
      <div className={styles.ftag} aria-live="polite">
        <span className={styles.flogo}>
          {cur.logo
            ? <img src={cur.logo} alt="" />
            : <span style={{ fontFamily: 'var(--tf-display)', fontWeight: 800, color: 'var(--tf-blue)', fontSize: 12 }}>{cur.initials}</span>}
        </span>
        <span>
          {cur.name}
          <span className={styles.ftagMeta} style={{ display: 'block' }}>{cur.cat}</span>
        </span>
      </div>

      {/* framed, cycling screenshot */}
      <div className={styles.card3d}>
        <div className={styles.card3dBar}>
          <span className={styles.card3dDot} /><span className={styles.card3dDot} /><span className={styles.card3dDot} />
        </div>
        <div className={styles.hcViewport}>
          {SLIDES.map((s, i) => (
            <img
              key={s.name}
              className={`${styles.hcSlide} ${i === idx ? styles.hcActive : ''}`}
              src={s.src}
              alt={`${s.name} — ${s.cat}`}
              loading={i === 0 ? 'eager' : 'lazy'}
              aria-hidden={i !== idx}
            />
          ))}
        </div>
      </div>

      {/* progress dots */}
      <div className={styles.hcDots} role="tablist" aria-label="Featured applications">
        {SLIDES.map((s, i) => (
          <button
            key={s.name}
            type="button"
            className={`${styles.hcDot} ${i === idx ? styles.hcDotOn : ''}`}
            aria-label={s.name}
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </>
  );
}
