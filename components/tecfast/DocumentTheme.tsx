'use client';

import { useEffect } from 'react';

/*
 * Sets the document (html) background to TecFast's paper while the surface is
 * mounted, and restores it on navigation away.
 *
 * Why this and not CSS: the site <body> is the personal site's warmer beige
 * (globals.css), and TecFast's cooler paper is painted by the `.root` wrapper
 * plus a fixed background layer, which cover the viewport during normal
 * scroll. But iOS / macOS rubber-band overscroll paints the canvas OUTSIDE
 * that layer, flashing the wrong beige at the edges. The clean fix is to set
 * the TecFast paper on the root element. A per-route global CSS import does
 * not reliably get linked from a nested App Router layout, so this sets it
 * imperatively instead. No visible flash: the fixed layer already covers the
 * viewport from first paint, and the overscroll zone only appears after a
 * deliberate scroll, well after hydration.
 *
 * Keep PAPER in step with --tf-paper in tecfast.module.css.
 */
const PAPER = '#F8F6EE';

export function DocumentTheme() {
  useEffect(() => {
    const html = document.documentElement;
    const prev = html.style.backgroundColor;
    html.style.backgroundColor = PAPER;
    return () => { html.style.backgroundColor = prev; };
  }, []);
  return null;
}
