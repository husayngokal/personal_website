'use client';

import { useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowRight } from './marks';

/*
 * Big, readable per-project image gallery. Every image is shown at the same
 * full frame size and flipped through horizontally (arrows + dots), instead of
 * a main shot plus tiny thumbnails. One image = no controls.
 */
export function ProjectGallery({ images, alt }: { images: string[]; alt: string }) {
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
        <div className={styles.gShotWrap}>
          <div className={styles.gShot} key={idx}>
            <img src={images[idx]} alt={alt} loading="lazy" />
          </div>
        </div>
      </div>

      {n > 1 && (
        <div className={styles.gNav}>
          <div className={styles.gDots}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.gDot} ${i === idx ? styles.gDotOn : ''}`}
                aria-label={`Image ${i + 1}`}
                aria-current={i === idx}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
          <div className={styles.gArrows}>
            <button type="button" className={styles.navArrow} aria-label="Previous image" onClick={() => go(-1)}>
              <IconArrowRight width={16} height={16} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button type="button" className={styles.navArrow} aria-label="Next image" onClick={() => go(1)}>
              <IconArrowRight width={16} height={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
