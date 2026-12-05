'use client';

import { useEffect, useState } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';

/*
 * "Pause motion" control for the TecFast surface — the comet, the floating
 * tag, the ignition pulse and the marquee are the only moving things, and
 * this lets a visitor stop all of them at once. It flips a data attribute on
 * <html>; the stylesheet pauses every animation off that single hook
 * (html[data-tf-paused]). Reduced-motion users already get stillness from
 * the media query, so this starts by reflecting that preference, then lets
 * anyone override it either way.
 *
 * Progressive enhancement: with no JS the button never renders and the CSS
 * animations simply play (or stay off under prefers-reduced-motion).
 */
export function MotionToggle() {
  const [paused, setPaused] = useState(false);

  // Reflect the OS reduced-motion preference as the initial state.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setPaused(true);
      document.documentElement.setAttribute('data-tf-paused', '');
    }
  }, []);

  const toggle = () => {
    setPaused((p) => {
      const next = !p;
      const html = document.documentElement;
      if (next) html.setAttribute('data-tf-paused', '');
      else html.removeAttribute('data-tf-paused');
      return next;
    });
  };

  // Clean the hook up if the surface unmounts mid-pause.
  useEffect(() => () => document.documentElement.removeAttribute('data-tf-paused'), []);

  return (
    <button
      type="button"
      className={styles.motionBtn}
      onClick={toggle}
      aria-pressed={paused}
      title={paused ? 'Resume motion' : 'Pause motion'}
    >
      <span className={styles.motionGlyph} aria-hidden />
      {paused ? 'Motion off' : 'Motion on'}
    </button>
  );
}
