import type { SVGProps } from 'react';

/*
 * The TFV comet-strike mark, rebuilt as a clean vector from the painted
 * original: the TFV wordmark with a blue comet looping over the top and a
 * red ignition streak firing up to the right. The letters are set in the
 * real Saira display face (so they stay crisp and uniform at any size) and
 * use `currentColor` — black on the light theme, white when reversed for
 * dark. The comet is blue and the ignition red in both themes, matching the
 * brand's "blue = orbit, red = launch" system.
 *
 * Decorative; the accessible name comes from the surrounding link/label.
 */
export function TfLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 268 128" fill="none" aria-hidden focusable={false} {...props}>
      <defs>
        <linearGradient id="tfvComet" x1="24" y1="96" x2="236" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5D8CFF" stopOpacity="0" />
          <stop offset="0.45" stopColor="#3E78E6" stopOpacity="0.85" />
          <stop offset="1" stopColor="#1E5BD6" />
        </linearGradient>
      </defs>

      {/* blue comet: loops around the left and sweeps over the top */}
      <path
        d="M150 110 C 70 118 20 98 20 64 C 20 30 78 16 150 20 C 192 22 220 32 240 48"
        stroke="url(#tfvComet)" strokeWidth="6.5" strokeLinecap="round"
      />
      {/* comet head */}
      <circle cx="241" cy="48" r="8" fill="#1E5BD6" />
      <circle cx="241" cy="48" r="3.6" fill="#EAF1FF" />

      {/* red ignition streak + spark, firing up to the right */}
      <path d="M150 104 C 182 96 210 74 238 26" stroke="#E5372A" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <path d="M170 92 L244 18" stroke="#E5372A" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M244 18 l4 9 -9 -4 9 -4 -4 9 z" fill="#F7B733" />
      <circle cx="244" cy="18" r="3.4" fill="#FF6A42" />

      {/* TFV wordmark — real Saira, uniform letterforms */}
      <text
        x="135" y="92"
        textAnchor="middle"
        fontFamily="var(--font-saira), 'Saira', system-ui, sans-serif"
        fontWeight="800"
        fontSize="78"
        letterSpacing="-3"
        fill="currentColor"
      >
        TFV
      </text>
    </svg>
  );
}
