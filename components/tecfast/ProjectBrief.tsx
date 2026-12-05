'use client';

import { useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';
import { IconPlus } from './marks';

export type BriefDetail = {
  deployment: string;
  compliance: string;
  deliverable: string;
};

export function ProjectBrief({ detail }: { detail: BriefDetail }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.briefWrap}>
      <button
        type="button"
        className={styles.briefTrigger}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>Architecture &amp; operational scope</span>
        <span className={`${styles.briefPlus} ${open ? styles.briefPlusOpen : ''}`} aria-hidden>
          <IconPlus width={14} height={14} />
        </span>
      </button>
      {open && (
        <div className={styles.briefPanel}>
          <div className={styles.briefRow}>
            <span className={styles.briefKey}>Deployment</span>
            <span className={styles.briefVal}>{detail.deployment}</span>
          </div>
          <div className={styles.briefRow}>
            <span className={styles.briefKey}>Boundary</span>
            <span className={styles.briefVal}>{detail.compliance}</span>
          </div>
          <div className={styles.briefRow}>
            <span className={styles.briefKey}>Output</span>
            <span className={styles.briefVal}>{detail.deliverable}</span>
          </div>
        </div>
      )}
    </div>
  );
}
