import type { Metadata, Viewport } from 'next';
import { inter, instrumentSerif, jetbrainsMono } from '@/app/fonts';
import { DocumentTheme } from '@/components/tecfast/DocumentTheme';
import styles from './tecfast.module.css';

/*
 * TecFast layout — the brand boundary.
 *
 * Scoped typography: Inter (display + body), Instrument Serif (italic accents),
 * JetBrains Mono (eyebrows, index numerals, technical metadata).
 * ChromeGate withholds the personal site's paper nav/search on /tecfast.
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

export const viewport: Viewport = {
  themeColor: '#F7F9FB',
  colorScheme: 'light',
};

export default function TecFastLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${styles.root} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
      <DocumentTheme />
      {children}
    </div>
  );
}
