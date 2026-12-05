'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconArrowUpRight, IconClose, IconMenu } from './marks';

const LINKS = [
  { href: '#work', label: 'The work' },
  { href: '#more', label: 'More projects' },
  { href: '#partners', label: 'Partners' },
  { href: '#studio', label: 'Studio' },
  { href: '#contact', label: 'Contact' },
];

export function NavHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className={styles.navTop}>
      <nav className={styles.nav} aria-label="TecFast Ventures">
        <Link href="/tecfast" className={styles.brand} aria-label="TecFast Ventures — home">
          <img
            src="/tecfast/brand/tfv-mark-dark.png"
            alt="TFV"
            className={styles.brandMark}
          />
          <span className={styles.brandDivider} aria-hidden />
          <span className={styles.brandText}>
            TecFast Ventures
            <span className={styles.brandDot} aria-hidden />
          </span>
        </Link>

        <div className={`${styles.navLinks} ${styles.navLinksHideMobile}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </div>

        <div className={styles.navActions}>
          <a href="#contact" className={styles.navPill}>
            Let’s talk <IconArrowUpRight className={styles.arrow} width={14} height={14} />
          </a>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <IconClose width={18} height={18} /> : <IconMenu width={18} height={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className={styles.mobileDrawer} role="dialog" aria-label="Navigation menu">
          <div className={styles.mobileDrawerLinks}>
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
          <div className={styles.mobileDrawerCtas}>
            <a
              href="https://cal.com/tecfast/20min"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
              onClick={() => setOpen(false)}
            >
              Book a 20-min call <IconArrowUpRight width={14} height={14} />
            </a>
            <a
              href="mailto:husayn@husayngokal.com"
              className={styles.btnGhost}
              onClick={() => setOpen(false)}
            >
              husayn@husayngokal.com
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
