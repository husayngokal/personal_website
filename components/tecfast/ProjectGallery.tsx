'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowRight, IconClose, IconExpand } from './marks';

export type GalleryView = {
  label: string;
  src: string;
};

export function ProjectGallery({
  views,
  alt,
  fit = 'cover',
}: {
  views: GalleryView[];
  alt: string;
  fit?: 'cover' | 'natural';
}) {
  const [idx, setIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const n = views.length;
  const go = (d: number) => setIdx((i) => ((i + d) % n + n) % n);
  const cur = views[idx];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
      else if (e.key === 'ArrowRight' && n > 1) go(1);
      else if (e.key === 'ArrowLeft' && n > 1) go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, n]);

  return (
    <>
      <div className={styles.projGallery} data-sp>
        {/* Subtle orbital ring behind product window */}
        <svg className={styles.projOrbit} viewBox="0 0 600 440" aria-hidden>
          <ellipse cx="300" cy="220" rx="280" ry="165" transform="rotate(-8 300 220)" />
          <ellipse cx="300" cy="220" rx="220" ry="125" transform="rotate(6 300 220)" />
        </svg>

        {n > 1 && (
          <div className={styles.viewTabs} role="tablist" aria-label={`${alt} views`}>
            {views.map((v, i) => (
              <button
                key={v.src}
                type="button"
                role="tab"
                aria-selected={i === idx}
                className={`${styles.viewTab} ${i === idx ? styles.viewTabOn : ''}`}
                onClick={() => setIdx(i)}
              >
                {v.label}
              </button>
            ))}
          </div>
        )}

        <div className={styles.gFrame}>
          <div className={styles.gBar}>
            <span className={styles.projFrameDot} />
            <span className={styles.projFrameDot} />
            <span className={styles.projFrameDot} />
            <span className={styles.gViewLabel}>{cur.label}</span>
            {n > 1 && <span className={styles.gCount}>{idx + 1} / {n}</span>}
          </div>

          <div className={`${styles.gShotWrap} ${fit === 'natural' ? styles.gScrollable : ''}`}>
            <button
              type="button"
              className={styles.gShotBtn}
              aria-label={`Inspect ${alt} — ${cur.label} in full screen`}
              onClick={() => { setZoomed(false); setLightbox(true); }}
            >
              <div className={styles.gShot} key={idx}>
                <img
                  src={cur.src}
                  alt={n > 1 ? `${alt} — ${cur.label} (${idx + 1} of ${n})` : `${alt} — ${cur.label}`}
                  loading="lazy"
                />
              </div>
            </button>

            {fit === 'natural' && (
              <div className={styles.scrollCue} aria-hidden>
                Scroll full report ↓
              </div>
            )}

            <button
              type="button"
              className={styles.inspectPill}
              onClick={() => { setZoomed(false); setLightbox(true); }}
            >
              <IconExpand width={14} height={14} />
              <span>Inspect interface</span>
            </button>
          </div>
        </div>

        <div className={styles.gCaptionRow}>
          <span className={styles.gCaption}>Actual product screen · click to inspect</span>
          {n > 1 && (
            <div className={styles.gArrows}>
              <button type="button" className={styles.navArrowSm} aria-label="Previous view" onClick={() => go(-1)}>
                <IconArrowRight width={14} height={14} style={{ transform: 'rotate(180deg)' }} />
              </button>
              <button type="button" className={styles.navArrowSm} aria-label="Next view" onClick={() => go(1)}>
                <IconArrowRight width={14} height={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {lightbox && typeof document !== 'undefined' && createPortal(
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${alt} — ${cur.label}`}
          onClick={() => setLightbox(false)}
        >
          <div className={styles.lightboxInner} onClick={(e) => e.stopPropagation()}>
            <div className={styles.lightboxTop}>
              <div className={styles.lightboxMeta}>
                <span className={styles.lightboxTitle}>{alt}</span>
                <span className={styles.lightboxSub}>{cur.label}{n > 1 ? ` · ${idx + 1} / ${n}` : ''}</span>
              </div>
              <div className={styles.lightboxControls}>
                {n > 1 && (
                  <div className={styles.lightboxTabs}>
                    {views.map((v, i) => (
                      <button
                        key={v.src}
                        type="button"
                        className={`${styles.lightboxTab} ${i === idx ? styles.lightboxTabOn : ''}`}
                        onClick={() => setIdx(i)}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                )}
                <button
                  type="button"
                  className={styles.lightboxAction}
                  onClick={() => setZoomed((z) => !z)}
                >
                  {zoomed ? 'Fit screen' : '100% zoom'}
                </button>
                <button
                  type="button"
                  className={styles.lightboxClose}
                  aria-label="Close inspector"
                  onClick={() => setLightbox(false)}
                >
                  <IconClose width={18} height={18} />
                </button>
              </div>
            </div>

            <div className={`${styles.lightboxBody} ${zoomed ? styles.lightboxBodyZoom : ''}`}>
              <img
                src={cur.src}
                alt={`${alt} — ${cur.label}`}
                className={zoomed ? styles.lightboxImgZoom : styles.lightboxImg}
              />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
