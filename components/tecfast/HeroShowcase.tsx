'use client';

import { useEffect, useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowDown, IconArrowRight } from './marks';
import { MotionToggle } from './MotionToggle';

const BRAND = '/tecfast/brand';
const SHOTS = '/tecfast/shots';

type App = { key: string; name: string; cat: string; shot: string; logo: string; anchor: string };

const APPS: App[] = [
  { key: 'datum', name: 'Datum', cat: 'Marine survey platform', shot: `${SHOTS}/datum.webp`, logo: `${BRAND}/datum.png`, anchor: '#proj-datum' },
  { key: 'slipwise', name: 'Slipwise', cat: 'War-risk underwriting', shot: `${SHOTS}/slipwise.webp`, logo: `${BRAND}/slipwise/slipwise-mark.png`, anchor: '#proj-slipwise' },
  { key: 'mpie', name: 'MPIE', cat: 'Customs enforcement', shot: `${SHOTS}/mpie.webp`, logo: `${BRAND}/mali-seal.png`, anchor: '#proj-mpie' },
  { key: 'kedge', name: 'Kedge', cat: 'Mooring analysis', shot: `${SHOTS}/kedge.webp`, logo: `${BRAND}/kedge.png`, anchor: '#proj-kedge' },
  { key: 'endorsements', name: 'Endorsements', cat: 'Flag-State AI', shot: `${SHOTS}/endorsements.webp`, logo: `${BRAND}/adoms-flag.png`, anchor: '#proj-endorsements' },
  { key: 'risk', name: 'Risk Matrix', cat: 'Due-diligence scoring', shot: `${SHOTS}/risk.webp`, logo: `${BRAND}/adoms-coat.png`, anchor: '#proj-risk' },
];

export function HeroStage() {
  const [idx, setIdx] = useState(0);
  const n = APPS.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (document.documentElement.hasAttribute('data-tf-paused')) return;
      setIdx((i) => (i + 1) % n);
    }, 4200);
    return () => window.clearInterval(t);
  }, [n]);

  const go = (next: number) => setIdx(((next % n) + n) % n);
  const cur = APPS[idx];
  const b1 = APPS[(idx + 1) % n];
  const b2 = APPS[(idx + 2) % n];

  return (
    <>
      <div className={styles.stage} data-sp>
        <svg className={styles.stageOrbit} viewBox="0 0 680 540" aria-hidden>
          <ellipse className={styles.o1} cx="340" cy="270" rx="318" ry="182" transform="rotate(-16 340 270)" />
          <ellipse className={styles.o3} cx="340" cy="270" rx="292" ry="140" transform="rotate(-6 340 270)" />
          <ellipse className={styles.o2} cx="340" cy="270" rx="236" ry="118" transform="rotate(-16 340 270)" />
        </svg>

        <div className={styles.floatCards}>
          <div className={`${styles.floatCard} ${styles.fcBack1}`} aria-hidden>
            <div className={styles.fcBar}><span className={styles.fcDot} /><span className={styles.fcDot} /><span className={styles.fcDot} /></div>
            <div className={styles.fcShot}><div className={styles.fcSwapFade} key={`b1-${idx}`}><img src={b1.shot} alt="" /></div></div>
          </div>
          <div className={`${styles.floatCard} ${styles.fcBack2}`} aria-hidden>
            <div className={styles.fcBar}><span className={styles.fcDot} /><span className={styles.fcDot} /><span className={styles.fcDot} /></div>
            <div className={styles.fcShot}><div className={styles.fcSwapFade} key={`b2-${idx}`}><img src={b2.shot} alt="" /></div></div>
          </div>
          <a href={cur.anchor} className={`${styles.floatCard} ${styles.fcFront}`} aria-label={`Jump to ${cur.name}`}>
            <div className={styles.fcBar}>
              <span className={styles.fcDot} />
              <span className={styles.fcDot} />
              <span className={styles.fcDot} />
              <span className={styles.fcUrl}>{cur.name.toLowerCase().replace(/\s+/g, '')}.tecfast.ventures</span>
            </div>
            <div className={styles.fcShot}>
              <div className={styles.fcSwap} key={`fr-${idx}`}>
                <img src={cur.shot} alt={`${cur.name} — ${cur.cat}`} />
              </div>
            </div>
          </a>
        </div>

        <div className={styles.stageMeta}>
          <span className={styles.li}>
            <img src={cur.logo} alt="" />
          </span>
          <div className={styles.stageLabel}>
            <div className={styles.name}>{cur.name}</div>
            <div className={styles.cat}>{cur.cat}</div>
          </div>
          <div className={styles.navArrows}>
            <button type="button" className={styles.navArrow} aria-label="Previous application" onClick={() => go(idx - 1)}>
              <IconArrowRight width={15} height={15} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button type="button" className={styles.navArrow} aria-label="Next application" onClick={() => go(idx + 1)}>
              <IconArrowRight width={15} height={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom hero switcher bar (Amir-style segmented strip) */}
      <div className={styles.heroFoot}>
        <div className={styles.logoStrip} role="group" aria-label="Choose an application to preview">
          {APPS.map((a, i) => (
            <button
              key={a.key}
              type="button"
              className={`${styles.logoItem} ${i === idx ? styles.on : ''}`}
              aria-pressed={i === idx}
              aria-label={`Show ${a.name}`}
              onClick={() => setIdx(i)}
            >
              <span className={styles.li}><img src={a.logo} alt="" /></span>
              <span className={styles.lt}>{a.name}</span>
            </button>
          ))}
        </div>
        <div className={styles.heroFootBar}>
          <a href="#work" className={styles.heroJump}>
            View all projects <IconArrowDown width={13} height={13} />
          </a>
          <MotionToggle />
        </div>
      </div>
    </>
  );
}
