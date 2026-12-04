'use client';

import { useRef, type ReactNode, type ElementType } from 'react';

/*
 * A card that tracks the cursor and writes its position into the --mx/--my
 * custom properties the TecFast stylesheet reads for the radial "spotlight"
 * glow (see .card::before in tecfast.module.css). No work happens until the
 * pointer is over the card; the handler only sets two CSS variables, so it
 * is cheap and never triggers React re-renders. Honours reduced motion
 * implicitly: the glow is a static-friendly opacity fade, not animation.
 */
export function SpotlightCard({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <Tag ref={ref as never} className={className} onPointerMove={onMove}>
      {children}
    </Tag>
  );
}
