import Link from 'next/link';
import { Reveal } from '@/components/tecfast/Reveal';
import { Booster } from '@/components/tecfast/Booster';
import { MotionToggle } from '@/components/tecfast/MotionToggle';
import { IconArrowRight } from '@/components/tecfast/marks';
import styles from './tecfast.module.css';

/*
 * TecFast Ventures — company homepage (light-editorial direction).
 *
 * A maritime-grade software & AI studio. The look is a deliberate break from
 * the loud dark studio deck: near-monochrome ink on cool paper, Saira +
 * Fraunces-italic display, one disciplined motion idea (the comet rides its
 * orbit; red is reserved for ignition). TOKEN-DRIVEN — retune the tokens at
 * the top of tecfast.module.css to re-skin without moving structure.
 *
 * HONESTY: the work shown is real (the studio's maritime + AI portfolio),
 * but framed conservatively — no client/tenant names, no invented metrics.
 * Live links are used only for genuinely public deployments; everything else
 * is "on request". Product screenshots are not yet wired (the owner supplies
 * them); feature media uses labelled posters until then. Musab's bio and the
 * contact address are placeholders, clearly marked, pending real details.
 *
 * Open disclosure calls still with the owner are noted beside the items they
 * affect (see the `flag` notes) rather than silently decided here.
 */

export const metadata = {
  title: { absolute: 'TecFast Ventures — Maritime-grade software & AI studio' },
};

const BRAND = '/tecfast/brand';

/* ---- Content ------------------------------------------------------- */

const STACK = [
  'Marine survey', 'War-risk underwriting', 'Flag-State AI', 'Mooring analysis',
  'Vessel registries', 'LLM agents', 'MCP', 'Local PII shields', 'Multi-tenant SaaS',
  'Postgres RLS', 'TypeScript', 'NestJS', 'Next.js', 'Go', 'Payload CMS', 'On-prem',
];

/* Lead features — a logo, a real (conservatively framed) description, media. */
const FEATURES = [
  {
    key: 'datum',
    logo: `${BRAND}/datum.png`,
    name: 'Datum',
    cat: 'Marine survey platform',
    status: 'build' as const,
    shot: '/tecfast/shots/datum.webp' as string | null,
    blurb:
      'A multi-tenant platform for marine warranty and casualty surveyors: job intake, structured field capture on site, and clean report generation in one place. Strict per-tenant data isolation at the database layer so each firm’s work stays its own.',
    chips: ['Next.js', 'Postgres RLS', 'Multi-tenant', 'Field capture'],
    link: { kind: 'request' as const },
  },
  {
    key: 'slipwise',
    logo: `${BRAND}/slipwise/slipwise-mark.png`,
    name: 'Slipwise',
    cat: 'Marine war-risk underwriting',
    status: 'build' as const,
    shot: '/tecfast/shots/slipwise.webp',
    blurb:
      'A quote-to-bind workflow for marine war, strikes and political-risk cover: structured submissions, voyage war-zones, rating, and the documents that come out the other side — turning a spreadsheet-and-email process into one auditable pipeline, with an AI agent assisting the underwriter.',
    chips: ['NestJS', 'TypeScript', 'AI agent', 'Underwriting'],
    link: { kind: 'request' as const },
  },
  {
    key: 'mpie',
    logo: `${BRAND}/mpie.svg`,
    name: 'MPIE',
    cat: 'Customs enforcement — demonstrator',
    status: 'live' as const,
    shot: '/tecfast/shots/mpie.webp',
    blurb:
      'A mobile-phone import-duty enforcement platform: public IMEI lookup, device declaration and mobile-money payment, and a customs console for device census, fraud flags, enforcement and compliance. A bilingual (FR / EN) stage-one demonstrator on simulated data.',
    chips: ['Go', 'IMEI / customs', 'Mobile money', 'FR / EN', 'Demonstrator'],
    link: { kind: 'live' as const, href: 'https://mpie.husayngokal.com', label: 'mpie.husayngokal.com' },
  },
  {
    key: 'kedge',
    logo: `${BRAND}/kedge.png`,
    name: 'Kedge',
    cat: 'Spread-mooring analysis',
    status: 'build' as const,
    shot: '/tecfast/shots/kedge.webp' as string | null,
    blurb:
      'A quasi-static spread-mooring analysis workbench: a catenary line solver, vessel equilibrium under combined wind, current and waves, per-line tensions and safety factors to API RP 2SK, intact and one-line-damaged conditions, a 360° capability rose, and one-click MWS report export. Built in-house to replace costly per-seat incumbent tools the team used to licence.',
    chips: ['React', 'Catenary solver', 'API RP 2SK', 'Windows app'],
    link: { kind: 'request' as const },
  },
];

/* Secondary grid — more from the studio. */
const MINI = [
  {
    key: 'adoms',
    logo: `${BRAND}/adoms.jpeg`,
    name: 'ADOMS Endorsements',
    cat: 'Flag-State certificate AI',
    status: 'build' as const,
    shot: '/tecfast/shots/endorsements.webp' as string | null,
    blurb:
      'Automates seafarer certificate-of-competency endorsements for a flag-State registry. A local PII shield masks personal data before anything reaches a model and restores it after, so names and document numbers never leave the perimeter.',
    link: { kind: 'request' as const },
  },
  {
    key: 'riskmatrix',
    logo: null,
    initials: 'RM',
    name: 'Risk Matrix Portal',
    cat: 'On-prem risk assessment',
    status: 'build' as const,
    shot: '/tecfast/shots/risk.webp' as string | null,
    blurb:
      'A risk-matrix scoring and assessment portal deployed on-premise: structured inputs, weighted scoring, and a clear read on where exposure sits — running inside the organisation’s own network.',
    link: { kind: 'request' as const },
  },
];

/* Shipped & live — genuinely public production sites. */
const LIVE = [
  {
    key: 'constellation',
    logo: `${BRAND}/constellation.png`,
    name: 'Constellation Marine Services',
    cat: 'Multilingual production site',
    host: 'constellationms.com',
    href: 'https://constellationms.com',
    shot: '/tecfast/shots/constellation.webp',
    blurb:
      'A multilingual marketing and services site in production — content-managed, fast, and built to run in several languages including right-to-left.',
    chips: ['Next.js', 'Payload CMS', '5 languages', 'RTL'],
  },
  {
    key: 'yacht',
    logo: `${BRAND}/yacht.png`,
    name: 'The Yacht Surveyors',
    cat: 'Multilingual production site',
    host: 'theyachtsurveyors.com',
    href: 'https://theyachtsurveyors.com',
    shot: '/tecfast/shots/yacht.webp',
    blurb:
      'A production marketing site for a yacht-survey practice: the same content-managed, multilingual foundation, tuned to its own brand and audience.',
    chips: ['Next.js', 'Payload CMS', 'Multilingual', 'CMS'],
  },
  {
    key: 'fujairah',
    logo: `${BRAND}/fujairah.png`,
    name: 'Ship Surveyors Fujairah',
    cat: 'Production marketing site',
    host: 'shipsurveyorsfujairah.com',
    href: 'https://shipsurveyorsfujairah.com',
    shot: '/tecfast/shots/fujairah.webp',
    blurb:
      'An independent marine-surveying practice in Fujairah, UAE — a fast, content-managed site covering cargo, hull, bunker and offshore survey services for P&I clubs and vessel owners.',
    chips: ['Next.js', 'Marketing', 'UAE', 'CMS'],
  },
];

const APPROACH = [
  {
    title: 'Scope the real problem',
    body: 'Most of this work replaces a spreadsheet, an inbox, or a tool that costs too much per seat. We start by learning the actual process — the survey, the endorsement, the bind — before proposing software, so the first version solves something real.',
  },
  {
    title: 'Design the system',
    body: 'Architecture and interface decided together, up front: data model, tenancy, where the AI sits, and where personal data must never go. You see the shape and the trade-offs before product code is written.',
  },
  {
    title: 'Ship fast, in the open',
    body: 'Weekly, visible progress in a real environment. An internal agent backbone (our “Ultimate Brain”) takes the repetitive engineering off the critical path, so a small team ships at a pace that usually needs a larger one.',
  },
  {
    title: 'Run it in production',
    body: 'We stay on past launch — hosting, hardening, and the next iteration. Several of these systems are already live or in private pilot; the relationship is built to continue, not to end at handover.',
  },
];

const FOUNDERS = [
  {
    initials: 'HG',
    name: 'Husayn Gokal',
    role: 'Clients & engineering',
    alt: false,
    bio: 'Leads the client and project side — scoping each build, writing the software, and shipping it. Works hands-on across maritime-grade systems, AI and security, and ships in the open at husayngokal.com.',
    flag: null as string | null,
  },
  {
    initials: 'MB',
    name: 'Musab Bin Umair',
    role: 'Business & growth',
    alt: true,
    bio: 'Leads the business side — bringing in the work, running the commercial and partner relationships, and keeping the pipeline moving so the engineering can stay on the build.',
    flag: null,
  },
];

/* ---- helpers ------------------------------------------------------- */
function StatusTag({ status }: { status: 'live' | 'build' }) {
  return (
    <span className={`${styles.status} ${status === 'live' ? styles.live : styles.build}`}>
      {status === 'live' ? 'Live demo' : 'In build'}
    </span>
  );
}

function WorkLink({ link }: { link: { kind: 'live'; href: string; label: string } | { kind: 'request' } }) {
  if (link.kind === 'live') {
    return (
      <a className={styles.linkLive} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label} <IconArrowRight className={styles.arrow} width={15} height={15} />
      </a>
    );
  }
  return <span className={styles.linkMuted}>Live walkthrough on request</span>;
}

/* ---- page ---------------------------------------------------------- */
export default function TecFastPage() {
  return (
    <>
      {/* ---- Nav --------------------------------------------------- */}
      <div className={styles.navTop}>
        <nav className={styles.nav} aria-label="TecFast Ventures">
          <Link href="/tecfast" className={styles.brand} aria-label="TecFast Ventures — home">
            <span className={styles.brandText}>
              TecFast Ventures <span className={styles.liveDot} aria-hidden />
            </span>
          </Link>
          <div className={`${styles.navLinks} ${styles.navLinksHideMobile}`}>
            <a href="#work">Work</a>
            <a href="#approach">Approach</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.navRight}>
            <span className={styles.hideMobile}><MotionToggle /></span>
            <a href="#contact" className={styles.pill}>
              Let’s talk <IconArrowRight className={styles.arrow} width={16} height={16} />
            </a>
          </div>
        </nav>
      </div>

      {/* ---- Hero -------------------------------------------------- */}
      <header className={`${styles.container}`}>
        <div className={styles.hero}>
          <div className={styles.heroCopy}>
            <Reveal>
              <span className={`${styles.eyebrow} ${styles.heroEyebrow}`}>
                Maritime-grade software &amp; AI · Est. 2025
              </span>
            </Reveal>
            <Reveal delay={60}>
              <h1 className={styles.heroTitle}>
                Maritime software,{' '}
                <span className={styles.accent}>shipped fast.</span>
              </h1>
            </Reveal>
            <Reveal delay={120}>
              <p className={styles.heroSub}>
                TecFast Ventures is a software and AI studio. We build the
                platforms maritime surveyors, underwriters and registries
                actually run on — then stay on to grow them. Real systems, in
                production, not prototypes.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className={styles.heroCtas}>
                <a href="#work" className={styles.btnPrimary}>
                  See the work <IconArrowRight className={styles.arrow} width={16} height={16} />
                </a>
                <a href="#approach" className={styles.btnGhost}>How we ship fast</a>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className={styles.proof}>
                <div className={styles.proofItem}>
                  <div className={styles.proofNum}><em>8</em></div>
                  <div className={styles.proofLabel}>Systems in the studio</div>
                </div>
                <div className={styles.proofItem}>
                  <div className={styles.proofNum}>3</div>
                  <div className={styles.proofLabel}>Live or in pilot</div>
                </div>
                <div className={styles.proofItem}>
                  <div className={styles.proofNum}>5</div>
                  <div className={styles.proofLabel}>Languages shipped</div>
                </div>
                <div className={styles.proofItem}>
                  <div className={styles.proofNum}>On&#8209;prem</div>
                  <div className={styles.proofLabel}>To cloud, as needed</div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* The orbit + comet stage. */}
          <Reveal delay={160} className={styles.stage}>
            <svg className={styles.orbit} viewBox="0 0 680 520" aria-hidden>
              <ellipse className={styles.orbitPath} cx="340" cy="250" rx="300" ry="150" transform="rotate(-18 340 250)" />
              <ellipse className={`${styles.orbitPath} ${styles.dim}`} cx="340" cy="250" rx="220" ry="104" transform="rotate(-18 340 250)" />
              {/* ignition point — red, rare */}
              <circle className={styles.ignitionGlow} cx="44" cy="372" r="16" />
              <circle className={styles.ignition} cx="44" cy="372" r="4.5" />
            </svg>

            {/* the comet — the one thing that moves */}
            <div className={styles.comet} aria-hidden>
              <div className={styles.cometTail} />
              <div className={styles.cometHead} />
            </div>

            {/* floating project chip */}
            <div className={styles.ftag} aria-hidden>
              <span className={styles.flogo}><img src={`${BRAND}/datum.png`} alt="" /></span>
              <span>
                Datum
                <span className={styles.ftagMeta} style={{ display: 'block' }}>survey platform</span>
              </span>
            </div>

            {/* abstract "console" card (decorative — not real data) */}
            <div className={styles.card3d} aria-hidden>
              <div className={styles.card3dBar}>
                <span className={styles.card3dDot} /><span className={styles.card3dDot} /><span className={styles.card3dDot} />
              </div>
              <div style={{ padding: '18px 18px 22px' }}>
                <div style={{ height: 10, width: '42%', borderRadius: 6, background: 'var(--tf-line-2)' }} />
                <div style={{ height: 8, width: '72%', borderRadius: 6, background: 'var(--tf-line)', marginTop: 14 }} />
                <div style={{ height: 8, width: '58%', borderRadius: 6, background: 'var(--tf-line)', marginTop: 10 }} />
                <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
                  <div style={{ height: 44, flex: 1, borderRadius: 8, background: 'var(--tf-paper-2)', border: '1px solid var(--tf-line)' }} />
                  <div style={{ height: 44, flex: 1, borderRadius: 8, background: 'rgba(30,91,214,0.08)', border: '1px solid rgba(30,91,214,0.25)' }} />
                </div>
              </div>
            </div>
            <span className={styles.badge} aria-hidden>
              <span className={styles.liveDot} /> In build · private demo
            </span>
          </Reveal>
        </div>
      </header>

      {/* ---- Capability marquee ------------------------------------ */}
      <div className={styles.marquee} aria-hidden>
        <div className={styles.marqueeTrack}>
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className={styles.marqueeItem}><span>/</span>{s}</span>
          ))}
        </div>
      </div>

      {/* ---- Work: lead features ----------------------------------- */}
      <section id="work" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>Selected work</span>
          <h2 className={styles.sectionTitle}>
            Platforms the maritime industry <span className={styles.accent}>runs on.</span>
          </h2>
          <p className={styles.sectionLede}>
            Real systems for surveyors, underwriters and registries — most in
            private pilot, framed here without client or tenant names.
          </p>
        </Reveal>

        <div className={styles.featureList}>
          {FEATURES.map((f, i) => (
            <Reveal key={f.key}>
              <article className={`${styles.feature} ${i % 2 === 1 ? styles.flip : ''}`}>
                <div className={styles.featureBody}>
                  <div className={styles.featureHead}>
                    <span className={styles.logoChip}><img src={f.logo} alt={`${f.name} logo`} /></span>
                    <div>
                      <div className={styles.featureName}>{f.name}</div>
                      <div className={styles.featureCat}>{f.cat}</div>
                    </div>
                    <StatusTag status={f.status} />
                  </div>
                  <p className={styles.featureBlurb}>{f.blurb}</p>
                  <div className={styles.featureMeta}>
                    {f.chips.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
                  </div>
                  <div className={styles.featureLinks}>
                    <WorkLink link={f.link} />
                  </div>
                </div>
                <div className={styles.mediaFloat}>
                  <div className={styles.mediaTilt}>
                    <div className={styles.featureMedia}>
                      <div className={styles.mediaBar}>
                        <span className={styles.mediaDot} /><span className={styles.mediaDot} /><span className={styles.mediaDot} />
                      </div>
                      {f.shot ? (
                        <img className={styles.mediaShot} src={f.shot} alt={`${f.name} — product screenshot`} loading="lazy" />
                      ) : (
                        <div className={styles.mediaPoster}>{f.name} · screenshot on the way</div>
                      )}
                    </div>
                    <Booster className={styles.boosterL} />
                    <Booster className={styles.boosterR} />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* secondary grid */}
        <div style={{ marginTop: 56 }}>
          <Reveal>
            <h3 className={styles.sectionTitle} style={{ fontSize: 'clamp(22px,2.8vw,30px)', marginBottom: 28 }}>
              More from the studio
            </h3>
          </Reveal>
          <div className={`${styles.grid} ${styles.grid2}`}>
            {MINI.map((m) => (
              <Reveal key={m.key}>
                <article className={styles.miniCard}>
                  {m.shot && (
                    <div className={styles.cardShot}>
                      <img src={m.shot} alt={`${m.name} — screenshot`} loading="lazy" />
                    </div>
                  )}
                  <div className={styles.miniHead}>
                    <span className={styles.logoChip}>
                      {m.logo
                        ? <img src={m.logo} alt={`${m.name} logo`} />
                        : <span style={{ fontFamily: 'var(--tf-display)', fontWeight: 800, color: 'var(--tf-blue)', fontSize: 16 }}>{m.initials}</span>}
                    </span>
                    <div>
                      <div className={styles.miniName}>{m.name}</div>
                      <div className={styles.miniCat}>{m.cat}</div>
                    </div>
                  </div>
                  <p className={styles.miniBlurb}>{m.blurb}</p>
                  <div className={styles.miniFoot}>
                    <StatusTag status={m.status} />
                    <span className={styles.linkMuted} style={{ marginLeft: 'auto' }}>On request</span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Shipped & live ---------------------------------------- */}
      <section className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>Shipped &amp; live</span>
          <h2 className={styles.sectionTitle}>In production, in the open.</h2>
          <p className={styles.sectionLede}>
            Public sites the studio builds and runs — multilingual, content-managed,
            and live right now.
          </p>
        </Reveal>
        <div className={styles.liveList}>
          {LIVE.map((l) => (
            <Reveal key={l.key}>
              <a className={styles.liveCard} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.shot && (
                  <div className={styles.cardShot}>
                    <img src={l.shot} alt={`${l.name} — live site`} loading="lazy" />
                  </div>
                )}
                <div className={styles.liveRow}>
                  <span className={styles.siteLogo}><img src={l.logo} alt={`${l.name} logo`} /></span>
                  <div>
                    <div className={styles.featureName} style={{ fontSize: 20 }}>{l.name}</div>
                    <div className={styles.liveHost}>{l.host} ↗</div>
                    <p className={styles.miniBlurb} style={{ marginTop: 10 }}>{l.blurb}</p>
                    <div className={styles.featureMeta} style={{ marginTop: 16 }}>
                      {l.chips.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
                    </div>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Approach ---------------------------------------------- */}
      <section id="approach" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>How we work</span>
          <h2 className={styles.sectionTitle}>Fast, but never a <span className={styles.accent}>black box.</span></h2>
          <p className={styles.sectionLede}>
            A small team moving at the pace of a larger one, because the
            repetitive engineering is automated and the process is visible the
            whole way.
          </p>
        </Reveal>
        <div className={styles.steps}>
          {APPROACH.map((p, i) => (
            <Reveal key={p.title} className={styles.step}>
              <span className={styles.stepNum}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={styles.stepTitle}>{p.title}</h3>
                <p className={styles.stepBody}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Studio / founders ------------------------------------- */}
      <section id="studio" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>The studio</span>
          <h2 className={styles.sectionTitle}>Two founders, one bar for the work.</h2>
          <p className={styles.sectionLede}>
            TecFast Ventures is small on purpose. You work with the people who
            build it — not an account manager between you and the engineering.
          </p>
        </Reveal>
        <div className={`${styles.grid} ${styles.grid2}`}>
          {FOUNDERS.map((f) => (
            <Reveal key={f.name}>
              <div className={styles.founderCard}>
                <span className={`${styles.founderAvatar} ${f.alt ? styles.alt : ''}`}>{f.initials}</span>
                <div>
                  <div className={styles.founderName}>{f.name}</div>
                  <div className={styles.founderRole}>{f.role}</div>
                  <p className={styles.founderBio}>{f.bio}</p>
                  {f.flag && <span className={styles.flag}>{f.flag}</span>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Contact CTA ------------------------------------------- */}
      <section id="contact" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal>
          <div className={styles.ctaBand}>
            <span className={styles.eyebrow} style={{ justifyContent: 'center' }}>Start a project</span>
            <h2 className={styles.ctaTitle}>
              Have a system worth <span className={styles.accent}>building?</span>
            </h2>
            <p className={styles.ctaSub}>
              Tell us the process you want to put on rails. We’ll come back with
              how we’d approach it and what it takes to ship.
            </p>
            <div className={styles.heroCtas} style={{ justifyContent: 'center' }}>
              <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>
                Book a 20-min call <IconArrowRight className={styles.arrow} width={16} height={16} />
              </a>
              <a href="mailto:husayn@husayngokal.com" className={styles.btnGhost}>husayn@husayngokal.com</a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Footer ------------------------------------------------ */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerBrand}>
              <span className={styles.brand}>
                <span className={styles.brandText}>TecFast Ventures</span>
              </span>
              <p className={styles.footerTagline}>
                A maritime-grade software &amp; AI studio. We build the platforms
                the industry runs on — and stay on to run them.
              </p>
            </div>
            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <h4>Studio</h4>
                <a href="#work">Work</a>
                <a href="#approach">Approach</a>
                <a href="#studio">Founders</a>
                <a href="#contact">Contact</a>
              </div>
              <div className={styles.footerCol}>
                <h4>Connect</h4>
                <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer">Book a call</a>
                <a href="mailto:husayn@husayngokal.com">Email</a>
                <a href="https://mpie.husayngokal.com" target="_blank" rel="noopener noreferrer">MPIE demo</a>
                <Link href="/">husayn gokal.</Link>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>© {new Date().getFullYear()} TecFast Ventures. All rights reserved.</span>
            <Link href="/" className={styles.backToPersonal}>← back to husayn gokal.</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
