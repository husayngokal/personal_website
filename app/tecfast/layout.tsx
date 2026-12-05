import type { Metadata, Viewport } from 'next';
import { sourceSerif, plexSans, plexMono } from '@/app/fonts';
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

const TF_TITLE = 'TecFast Ventures — Software & AI for regulated industries';
const TF_DESCRIPTION =
  'Compliance-grade software and AI for regulated industries — the platforms marine surveyors, underwriters, flag-State registries and customs authorities actually run on. Real systems, built and shipped by TecFast Ventures.';

export const metadata: Metadata = {
  title: {
    absolute: TF_TITLE,
  },
  description: TF_DESCRIPTION,
  openGraph: {
    type: 'website',
    title: TF_TITLE,
    description: TF_DESCRIPTION,
    url: 'https://husayngokal.com/tecfast',
    siteName: 'TecFast Ventures',
  },
  twitter: {
    card: 'summary_large_image',
    title: TF_TITLE,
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
    <div className={`${styles.root} ${sourceSerif.variable} ${plexSans.variable} ${plexMono.variable}`}>
      {/* Paper document background for overscroll; self-cleans on nav away. */}
      <DocumentTheme />
      {children}
    </div>
  );
}
