'use client';

import { usePathname } from 'next/navigation';

/*
 * Hides the global site chrome (top nav, footer line, Cmd-K palette) on the
 * Studio surface. Studio is a private authoring tool with its own header, so
 * the marketing chrome would just stack a second header on top of it.
 *
 * The same applies to the TecFast surface (/tecfast): it is a company brand
 * with its own navigation, footer, and dark theme, deliberately broken out
 * of the personal site's editorial chrome. The paper-register top nav and
 * memento line would read as foreign on it, so they are withheld there too.
 *
 * Server components (e.g. TopNav) are passed through as
 * children; this client wrapper only decides whether to include them, based on
 * the current path.
 */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/studio')) return null;
  if (pathname?.startsWith('/tecfast')) return null;
  return <>{children}</>;
}
