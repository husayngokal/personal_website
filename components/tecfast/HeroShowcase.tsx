'use client';

import { useEffect, useRef, useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowRight } from './marks';

const BRAND = '/tecfast/brand';
const SHOTS = '/tecfast/shots';

type App = { key: string; name: string; cat: string; shot: string; logo?: string; initials?: string };

const APPS: App[] = [
  { key: 'datum', name: 'Datum', cat: 'Marine survey platform', shot: `${SHOTS}/datum.webp`, logo: `${BRAND}/datum.png` },
  { key: 'slipwise', name: 'Slipwise', cat: 'War-risk underwriting', shot: `${SHOTS}/slipwise.webp`, logo: `${BRAND}/slipwise/slipwise-mark.png` },
  { key: 'mpie', name: 'MPIE', cat: 'Customs enforcement', shot: `${SHOTS}/mpie.webp`, logo: `${BRAND}/mpie.svg` },
  { key: 'kedge', name: 'Kedge', cat: 'Mooring analysis', shot: `${SHOTS}/kedge.webp`, logo: `${BRAND}/kedge.png` },
  { key: 'risk', name: 'Risk Matrix Portal', cat: 'Due-diligence scoring', shot: `${SHOTS}/risk.webp`, initials: 'RM' },
  { key: 'endorsements', name: 'ADOMS Endorsements', cat: 'Flag-State AI', shot: `${SHOTS}/endorsements.webp`, logo: `${BRAND}/adoms.jpeg` },
];

function LogoChip({ app, cls }: { app: App; cls: string }) {
  return (
    <span className={cls}>
      {app.logo
        ? <img src={app.logo} alt="" />
        : <span style={{ fontFamily: 'var(--tf-font-display)', fontWeight: 700, color: 'var(--tf-accent)', fontSize: 15 }}>{app.initials}</span>}
    </span>
  );
}

export function HeroShowcase() {
  const [idx, setIdx] = useState(0);
  const n = APPS.length;
  // bump a key on each change so the shot replays its enter animation
  const swapKey = useRef(0);
  swapKey.current += 1;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => {
      if (document.documentElement.hasAttribute('data-tf-paused')) return;
      setIdx((i) => (i + 1) % n);
    }, 3800);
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
          <ellipse className={styles.o1} cx="340" cy="270" rx="320" ry="180" transform="rotate(-16 340 270)" />
          <ellipse className={styles.o2} cx="340" cy="270" rx="240" ry="120" transform="rotate(-16 340 270)" />
        </svg>

        <div className={styles.floatCards}>
          <div className={`${styles.floatCard} ${styles.fcBack1}`} aria-hidden>
            <div className={styles.fcBar}><span className={styles.fcDot} /><span className={styles.fcDot} /><span className={styles.fcDot} /></div>
            <div className={styles.fcShot}><div className={styles.fcSwapFade} key={`b1-${swapKey.current}`}><img src={b1.shot} alt="" /></div></div>
          </div>
          <div className={`${styles.floatCard} ${styles.fcBack2}`} aria-hidden>
            <div className={styles.fcBar}><span className={styles.fcDot} /><span className={styles.fcDot} /><span className={styles.fcDot} /></div>
            <div className={styles.fcShot}><div className={styles.fcSwapFade} key={`b2-${swapKey.current}`}><img src={b2.shot} alt="" /></div></div>
          </div>
          <div className={`${styles.floatCard} ${styles.fcFront}`}>
            <div className={styles.fcBar}><span className={styles.fcDot} /><span className={styles.fcDot} /><span className={styles.fcDot} /></div>
            <div className={styles.fcShot}>
              <div className={styles.fcSwap} key={`fr-${swapKey.current}`}>
                <img src={cur.shot} alt={`${cur.name} — ${cur.cat}`} />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.stageMeta}>
          <LogoChip app={cur} cls={styles.li} />
          <div className={styles.stageLabel}>
            <div className={styles.name}>{cur.name}</div>
            <div className={styles.cat}>{cur.cat}</div>
          </div>
          <div className={styles.navArrows}>
            <button type="button" className={styles.navArrow} aria-label="Previous application" onClick={() => go(idx - 1)}>
              <IconArrowRight width={16} height={16} style={{ transform: 'rotate(180deg)' }} />
            </button>
            <button type="button" className={styles.navArrow} aria-label="Next application" onClick={() => go(idx + 1)}>
              <IconArrowRight width={16} height={16} />
            </button>
          </div>
        </div>
      </div>

      {/* project logo strip — switches the active project */}
      <div className={styles.logoStrip} role="tablist" aria-label="Applications">
        {APPS.map((a, i) => (
          <button
            key={a.key}
            type="button"
            className={`${styles.logoItem} ${i === idx ? styles.on : ''}`}
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
          >
            <LogoChip app={a} cls={styles.li} />
            <span className={styles.lt}>{a.name}</span>
          </button>
        ))}
      </div>
    </>
  );
}
