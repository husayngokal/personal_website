'use client';

import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties } from 'react';
import styles from '@/app/tecfast/tecfast.module.css';

/*
 * Scroll-reveal wrapper for the TecFast surface. Adds the reveal class on
 * mount, swaps to revealIn the first time the element enters the viewport.
 * Purely additive: if IntersectionObserver is unavailable, or the user
 * prefers reduced motion (the stylesheet neutralises the transition), the
 * content still shows. Content is never hidden without JS because we only
 * add the hiding class once mounted on the client.
 */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  delay = 0,
  style,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = [
    className,
    mounted ? styles.reveal : '',
    shown ? styles.revealIn : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      ref={ref as never}
      className={cls}
      style={{ ...style, transitionDelay: delay ? `${delay}ms` : undefined }}
    >
      {children}
    </Tag>
  );
}
