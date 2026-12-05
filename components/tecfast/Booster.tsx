'use client';

import { useId } from 'react';
import type { SVGProps } from 'react';

/*
 * A realistic rocket thruster for the bottom corners of the Work tiles:
 * actual hardware — a machined mounting collar, a flared, rib-cooled engine
 * bell with a dark throat — and a hot exhaust plume (white-blue shock core →
 * orange → red glow) firing out of it. Not a cartoon. The stylesheet applies
 * a fast flicker to the plume only (via the `plume` group's own animation is
 * avoided; the whole SVG flickers from the nozzle origin). Unique ids per
 * instance so multiple boosters don't collide.
 */
export function Booster(props: SVGProps<SVGSVGElement>) {
  const u = useId().replace(/[:]/g, '');
  const metal = `m-${u}`, metalV = `mv-${u}`, body = `b-${u}`, core = `c-${u}`,
    glow = `g-${u}`, soft = `s-${u}`, softer = `ss-${u}`, throat = `t-${u}`;
  return (
    <svg viewBox="0 0 64 238" fill="none" aria-hidden focusable={false} {...props}>
      <defs>
        {/* cross-barrel shading for a cylindrical metal look */}
        <linearGradient id={metal} x1="0" y1="0" x2="64" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#242C38" />
          <stop offset="0.22" stopColor="#7D8AA0" />
          <stop offset="0.46" stopColor="#CDD6E4" />
          <stop offset="0.62" stopColor="#8A97AC" />
          <stop offset="0.82" stopColor="#434D5D" />
          <stop offset="1" stopColor="#1E2531" />
        </linearGradient>
        <linearGradient id={metalV} x1="0" y1="30" x2="0" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9AA6BA" />
          <stop offset="1" stopColor="#3B4452" />
        </linearGradient>
        <radialGradient id={throat} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#FFB062" />
          <stop offset="0.4" stopColor="#7A3418" />
          <stop offset="1" stopColor="#0C1016" />
        </radialGradient>
        <linearGradient id={body} x1="32" y1="80" x2="32" y2="238" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFF7E8" />
          <stop offset="0.12" stopColor="#FFD079" />
          <stop offset="0.34" stopColor="#FF8F34" />
          <stop offset="0.62" stopColor="#F0472A" />
          <stop offset="0.84" stopColor="#CC2518" stopOpacity="0.6" />
          <stop offset="1" stopColor="#CC2518" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={core} x1="32" y1="78" x2="32" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#D9ECFF" />
          <stop offset="0.6" stopColor="#AFD4FF" />
          <stop offset="1" stopColor="#FFE6A8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={glow} cx="0.5" cy="0.28" r="0.6">
          <stop offset="0" stopColor="#FF8A3A" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#F0472A" stopOpacity="0.2" />
          <stop offset="1" stopColor="#F0472A" stopOpacity="0" />
        </radialGradient>
        <filter id={soft} x="-60%" y="-20%" width="220%" height="160%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id={softer} x="-90%" y="-30%" width="280%" height="180%"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>

      {/* heat glow behind everything */}
      <ellipse cx="32" cy="150" rx="24" ry="72" fill={`url(#${glow})`} filter={`url(#${softer})`} />

      {/* ---- exhaust plume (out of the bell throat) ---- */}
      <path d="M32 80 C 46 120 48 150 38 196 C 35 210 33 224 32 238 C 31 224 29 210 26 196 C 16 150 18 120 32 80 Z"
            fill={`url(#${body})`} filter={`url(#${soft})`} />
      <path d="M32 82 C 41 118 41 150 35 186 C 33.5 198 32.7 208 32 220 C 31.3 208 30.5 198 29 186 C 23 150 23 118 32 82 Z"
            fill={`url(#${body})`} />
      <path d="M32 82 C 37 116 37 146 33.5 176 C 32.8 186 32.4 194 32 204 C 31.6 194 31.2 186 30.5 176 C 27 146 27 116 32 82 Z"
            fill={`url(#${core})`} />

      {/* ---- engine hardware ---- */}
      {/* mounting collar + combustion chamber */}
      <rect x="20" y="0" width="24" height="10" rx="2" fill={`url(#${metal})`} />
      <rect x="22" y="9" width="20" height="26" fill={`url(#${metal})`} />
      <rect x="22" y="9" width="20" height="3" fill="#CDD6E4" opacity="0.7" />
      {/* flared bell */}
      <path d="M22 34 C 21 52 16 68 9 82 L 55 82 C 48 68 43 52 42 34 Z" fill={`url(#${metal})`} />
      {/* vertical highlight + cooling ribs */}
      <path d="M32 34 L32 82" stroke="#E8EEF7" strokeWidth="1.2" opacity="0.55" />
      <path d="M26 34 C 25 54 21 68 15.5 81" stroke="#1E2531" strokeWidth="1" opacity="0.5" />
      <path d="M38 34 C 39 54 43 68 48.5 81" stroke="#1E2531" strokeWidth="1" opacity="0.5" />
      <path d="M21 34 C 20 54 16 68 11 82" stroke="#AEB8C8" strokeWidth="0.8" opacity="0.6" />
      {/* bell lip + glowing throat */}
      <ellipse cx="32" cy="82" rx="23" ry="5.5" fill={`url(#${metalV})`} />
      <ellipse cx="32" cy="81.5" rx="15" ry="3.6" fill={`url(#${throat})`} />
      {/* top rim highlight */}
      <rect x="20" y="0" width="24" height="2.4" rx="1.2" fill="#DCE4F0" opacity="0.85" />
    </svg>
  );
}
