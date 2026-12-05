'use client';

import { useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowRight } from './marks';

/*
 * Contained per-project image gallery. Sits in the right column of a project
 * block (not full-bleed). Every image is shown in the same fixed frame and
 * flipped horizontally (arrows + dots), so the set reads as one surface.
 *
 *   fit="cover"   (default) — fixed 3:2 frame, cover-top. Smooth flips across a
 *                 set whose aspect ratios differ slightly (dashboards).
 *   fit="natural" — no fixed aspect; the image shows at its natural height.
 *                 For a single tall portrait (e.g. a full vertical flow) so
 *                 nothing is cropped.
 */
export function ProjectGallery({
  images,
  alt,
  fit = 'cover',
}: {
  images: string[];
  alt: string;
  fit?: 'cover' | 'natural';
}) {
  const [idx, setIdx] = useState(0);
  const n = images.length;
  const go = (d: number) => setIdx((i) => ((i + d) % n + n) % n);

  return (
    <div className={styles.projGallery} data-sp>
      <div className={styles.gFrame}>
        <div className={styles.gBar}>
          <span className={styles.projFrameDot} /><span className={styles.projFrameDot} /><span className={styles.projFrameDot} />
          {n > 1 && <span className={styles.gCount}>{idx + 1} / {n}</span>}
        </div>
        <div className={`${styles.gShotWrap} ${fit === 'natural' ? styles.gNatural : ''}`}>
          <div className={styles.gShot} key={idx}>
            <img src={images[idx]} alt={n > 1 ? `${alt} — view ${idx + 1} of ${n}` : alt} loading="lazy" />
          </div>
        </div>
      </div>
      {n > 1 && (
        <span className={styles.srOnly} aria-live="polite">{`${alt}, view ${idx + 1} of ${n}`}</span>
      )}

      {n > 1 && (
        <div className={styles.gNav}>
          <div className={styles.gDots}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.gDot} ${i === idx ? styles.gDotOn : ''}`}
                aria-label={`Image ${i + 1} of ${n}`}
                aria-current={i === idx}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
          <div className={styles.gArrows}>
            <button type="button" className={styles.navArrowSm} aria-label="Previous image" onClick={() => go(-1)}>
              <IconArrowRight width={15} height={15} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button type="button" className={styles.navArrowSm} aria-label="Next image" onClick={() => go(1)}>
              <IconArrowRight width={15} height={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
