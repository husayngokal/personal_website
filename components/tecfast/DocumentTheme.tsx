'use client';

import { useEffect } from 'react';

/*
 * Sets the document (html) background dark while the TecFast surface is
 * mounted, and restores it on navigation away.
 *
 * Why this and not CSS: the site <body> is paper-beige (globals.css) and the
 * dark brand is painted by the `.root` wrapper plus a fixed background layer,
 * which cover the viewport during normal scroll. But iOS / macOS rubber-band
 * overscroll paints the canvas OUTSIDE that layer, flashing beige. The clean
 * fix is a dark background on the root element. A per-route global CSS import
 * does not reliably get linked from a nested App Router layout, so this sets
 * it imperatively instead. No visible flash: the fixed layer already covers
 * the viewport from first paint, and the overscroll zone only appears after a
 * deliberate scroll, well after hydration.
 *
 * Keep DARK in step with --tf-bg in tecfast.module.css.
 */
const DARK = '#070A10';

export function DocumentTheme() {
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.backgroundColor;
    html.style.backgroundColor = DARK;
    return () => { html.style.backgroundColor = prev; };
  }, []);
  return null;
}
