import type { Metadata, Viewport } from 'next';
import { inter, instrumentSerif, jetbrainsMono } from '@/app/fonts';
import { DocumentTheme } from '@/components/tecfast/DocumentTheme';
import styles from './tecfast.module.css';

/*
 * TecFast layout — the brand boundary.
 *
 * This segment deliberately escapes the personal site's editorial system:
 *   - ChromeGate withholds the paper top-nav, memento line, and search
 *     palette on /tecfast (see components/ChromeGate.tsx).
 *   - TopScoreBar withholds the orange "this week" line here too.
 *   - The `.root` wrapper re-skins everything inside it (dark theme,
 *     type, links, cursor) via tecfast.module.css, overriding globals.css
 *     within this subtree only.
 *
 * So TecFast reads as its own company site while still being served from
 * husayngokal.com. Metadata below overrides the personal-site title
 * template (absolute title) and tints the mobile browser chrome dark.
 */

const TF_DESCRIPTION =
  'TecFast Ventures (TFV) is a software studio and venture builder: AI-native products built, shipped and grown, for ourselves and for clients. Engineering, agents, and the systems around them.';

export const metadata: Metadata = {
  title: {
    absolute: 'TecFast Ventures — Software studio and venture builder',
  },
  description: TF_DESCRIPTION,
  openGraph: {
    type: 'website',
    title: 'TecFast Ventures — Software studio and venture builder',
    description: TF_DESCRIPTION,
    url: 'https://husayngokal.com/tecfast',
    siteName: 'TecFast Ventures',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TecFast Ventures — Software studio and venture builder',
    description: TF_DESCRIPTION,
  },
  alternates: { canonical: '/tecfast' },
};

/* Light-paper chrome for the mobile browser bar. TecFast runs its own
   near-monochrome editorial palette (see --tf-paper in tecfast.module.css),
   distinct from the personal site's warmer beige. Scoped to this segment. */
export const viewport: Viewport = {
  themeColor: '#F8F6EE',
  colorScheme: 'light',
};

export default function TecFastLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.root} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      {/* Paper document background for overscroll; self-cleans on nav away. */}
      <DocumentTheme />
      {children}
    </div>
  );
}
