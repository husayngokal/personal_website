import type { SVGProps } from 'react';

/*
 * The TFV comet-orbit mark, rebuilt as a crisp vector for small sizes (the
 * user's painted logo is a raster for dark space and does not hold up at
 * nav scale on paper). It carries the brand's whole semantic system in one
 * glyph:
 *   - a faint ink orbit (the path things travel),
 *   - a comet that rides the top of that orbit, its trail fading from the
 *     cool ice-blue into a white head (the thing that moves / ships),
 *   - a single red ignition spark at the launch point (rare, meaningful).
 *
 * Decorative: aria-hidden. Colour comes from fixed brand values, not
 * currentColor, because the three tones are the meaning.
 */
export function TfLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      focusable={false}
      {...props}
    >
      <defs>
        <linearGradient id="tfComet" x1="4" y1="24" x2="27" y2="7" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5D8CFF" stopOpacity="0" />
          <stop offset="0.55" stopColor="#5D8CFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#1E5BD6" />
        </linearGradient>
      </defs>
      {/* faint orbit */}
      <ellipse
        cx="16" cy="16" rx="13.5" ry="7.4"
        transform="rotate(-30 16 16)"
        stroke="#15243B" strokeOpacity="0.28" strokeWidth="1.4"
      />
      {/* comet trail riding the orbit's upper arc */}
      <path
        d="M5.6 22.2 C 9 14.2 17 8.4 25.4 7.2"
        stroke="url(#tfComet)" strokeWidth="2.4" strokeLinecap="round"
      />
      {/* ignition spark — red, the launch point */}
      <circle cx="5.9" cy="22.3" r="1.9" fill="#E5372A" />
      {/* comet head — white over blue */}
      <circle cx="25.6" cy="7.1" r="3.3" fill="#1E5BD6" />
      <circle cx="25.6" cy="7.1" r="1.7" fill="#FFFFFF" />
    </svg>
  );
}
