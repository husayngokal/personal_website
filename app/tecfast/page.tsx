import Link from 'next/link';
import { Reveal } from '@/components/tecfast/Reveal';
import { HeroShowcase } from '@/components/tecfast/HeroShowcase';
import { MotionToggle } from '@/components/tecfast/MotionToggle';
import { ScrollFX } from '@/components/tecfast/ScrollFX';
import { IconArrowRight } from '@/components/tecfast/marks';
import styles from './tecfast.module.css';

/*
 * TecFast Ventures — Amir-clone direction (amirkazemkhani.com structure,
 * typography, colour treatment and motion), with TFV's content and brand
 * (name + comet logo + blue accent). Honest content; live links only for
 * genuinely public deployments. Awards & Stories are owner-supplied
 * placeholders.
 */
export const metadata = {
  title: { absolute: 'TecFast Ventures — Maritime-grade software & AI studio' },
};

const BRAND = '/tecfast/brand';
const SHOTS = '/tecfast/shots';

type Link2 = { kind: 'live'; href: string; label: string } | { kind: 'request' };

const PROJECTS: {
  key: string; logo?: string; initials?: string; line1: string; accent: string;
  cat: string; status: 'live' | 'build'; blurb: string; chips: string[]; link: Link2; shot: string | null;
}[] = [
  {
    key: 'datum', logo: `${BRAND}/datum.png`, line1: 'Every survey.', accent: 'One system.',
    cat: 'Marine survey platform', status: 'build',
    blurb: 'A multi-tenant platform for marine warranty and casualty surveyors — job intake, structured field capture on site, and clean report generation in one place, with strict per-tenant data isolation so each firm’s work stays its own.',
    chips: ['Next.js', 'Postgres RLS', 'Multi-tenant', 'AI reports'], link: { kind: 'request' }, shot: `${SHOTS}/datum.webp`,
  },
  {
    key: 'slipwise', logo: `${BRAND}/slipwise/slipwise-mark.png`, line1: 'War-risk cover.', accent: 'Bound faster.',
    cat: 'Marine war-risk underwriting', status: 'build',
    blurb: 'A quote-to-bind workflow for marine war, strikes and political-risk cover — structured submissions, voyage war-zones, rating and documents, with an AI agent assisting the underwriter. A spreadsheet-and-email process becomes one auditable pipeline.',
    chips: ['NestJS', 'TypeScript', 'AI agent', 'Underwriting'], link: { kind: 'request' }, shot: `${SHOTS}/slipwise.webp`,
  },
  {
    key: 'mpie', logo: `${BRAND}/mpie.svg`, line1: 'Every device.', accent: 'Declared & cleared.',
    cat: 'Customs enforcement — demonstrator', status: 'live',
    blurb: 'A mobile-phone import-duty enforcement platform — public IMEI lookup, device declaration and mobile-money payment, and a customs console for census, fraud, enforcement and compliance. A bilingual (FR / EN) stage-one demonstrator on simulated data.',
    chips: ['Go', 'IMEI / customs', 'Mobile money', 'FR / EN'], link: { kind: 'live', href: 'https://mpie.husayngokal.com', label: 'mpie.husayngokal.com' }, shot: `${SHOTS}/mpie.webp`,
  },
  {
    key: 'kedge', logo: `${BRAND}/kedge.png`, line1: 'Mooring analysis.', accent: 'In-house.',
    cat: 'Spread-mooring analysis', status: 'build',
    blurb: 'A quasi-static spread-mooring workbench — a catenary solver, vessel equilibrium under wind, current and waves, per-line tensions and safety factors to API RP 2SK, intact and damaged conditions, a 360° capability rose and one-click report export. Built to replace costly per-seat incumbent tools.',
    chips: ['React', 'Catenary solver', 'API RP 2SK', 'Windows app'], link: { kind: 'request' }, shot: `${SHOTS}/kedge.webp`,
  },
  {
    key: 'endorsements', logo: `${BRAND}/adoms.jpeg`, line1: 'Seafarer endorsements.', accent: 'Filed for you.',
    cat: 'Flag-State certificate AI', status: 'build',
    blurb: 'Automates seafarer certificate-of-competency endorsements for a flag-State registry. A local PII shield masks personal data before anything reaches a model and restores it after, so names and document numbers never leave the perimeter.',
    chips: ['AI agent', 'Local PII shield', 'Flag-State', 'Workflow'], link: { kind: 'request' }, shot: `${SHOTS}/endorsements.webp`,
  },
  {
    key: 'risk', initials: 'RM', line1: 'Pre-registration risk.', accent: 'Scored in minutes.',
    cat: 'On-prem due-diligence', status: 'build',
    blurb: 'A risk-matrix portal for vessel pre-registration due diligence — EQUASIS, UN / UK / US / EU sanctions and shadow-fleet checks, weighted scoring and an AI OSINT sanity check — running on-premise inside the organisation’s own network.',
    chips: ['On-prem', 'Sanctions screening', 'AI OSINT', 'Scoring'], link: { kind: 'request' }, shot: `${SHOTS}/risk.webp`,
  },
];

const MORE = [
  {
    key: 'constellation', logo: `${BRAND}/constellation.png`, name: 'Constellation Marine Services',
    cat: 'Multilingual production site', host: 'constellationms.com', href: 'https://constellationms.com', shot: `${SHOTS}/constellation.webp`,
    blurb: 'A multilingual marketing and services site in production — content-managed, fast, and built to run in several languages including right-to-left.',
  },
  {
    key: 'yacht', logo: `${BRAND}/yacht.png`, name: 'The Yacht Surveyors',
    cat: 'Multilingual production site', host: 'theyachtsurveyors.com', href: 'https://theyachtsurveyors.com', shot: `${SHOTS}/yacht.webp`,
    blurb: 'A production marketing site for a yacht-survey practice — the same content-managed, multilingual foundation, tuned to its own brand.',
  },
  {
    key: 'fujairah', logo: `${BRAND}/fujairah.png`, name: 'Ship Surveyors Fujairah',
    cat: 'Production marketing site', host: 'shipsurveyorsfujairah.com', href: 'https://shipsurveyorsfujairah.com', shot: `${SHOTS}/fujairah.webp`,
    blurb: 'An independent marine-surveying practice in Fujairah, UAE — a fast, content-managed site covering cargo, hull, bunker and offshore survey services.',
  },
];

/* Real relationships only: operators we build for, and the platform we won on.
   Distinct brands only — Fujairah runs under Constellation's own mark, so it
   stays in "More projects" rather than doubling the logo here. */
const INSTITUTIONS: { name: string; role: string; logo: string; emblem?: boolean }[] = [
  { name: 'Alibaba Cloud', role: 'Cloud platform', logo: `${BRAND}/alibaba-cloud.png` },
  { name: 'Constellation Marine', role: 'Survey & inspection group', logo: `${BRAND}/constellation.png`, emblem: true },
  { name: 'The Yacht Surveyors', role: 'Yacht condition surveys', logo: `${BRAND}/yacht.png` },
  { name: 'ADOMS', role: 'Flag-State registry', logo: `${BRAND}/adoms-wordmark.png` },
];

function StatusTag({ status }: { status: 'live' | 'build' }) {
  return <span className={`${styles.statusTag} ${status === 'build' ? styles.build : ''}`}>{status === 'live' ? 'Live demo' : 'In build'}</span>;
}
function WorkLink({ link }: { link: Link2 }) {
  if (link.kind === 'live') {
    return (
      <a className={styles.linkLive} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label} <IconArrowRight className={styles.arrow} width={15} height={15} />
      </a>
    );
  }
  return <span className={styles.linkMuted}>Live walkthrough on request</span>;
}

export default function TecFastPage() {
  return (
    <>
      <div className={styles.orbs} aria-hidden>
        <span className={`${styles.orb} ${styles.orb1}`} />
        <span className={`${styles.orb} ${styles.orb2}`} />
        <span className={`${styles.orb} ${styles.orb3}`} />
      </div>

      {/* ---- Nav ---- */}
      <div className={styles.navTop}>
        <nav className={styles.nav} aria-label="TecFast Ventures">
          <Link href="/tecfast" className={styles.brand} aria-label="TecFast Ventures — home">
            <span className={styles.brandBadge}><img src="/tecfast/brand/tfv-logo.png" alt="TFV" /></span>
            <span className={styles.brandText}>TecFast Ventures <span className={styles.brandDot} aria-hidden /></span>
          </Link>
          <div className={`${styles.navLinks} ${styles.navLinksHideMobile}`}>
            <a href="#work">The work</a>
            <a href="#more">More projects</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className={styles.navPill}>Let’s talk <IconArrowRight className={styles.arrow} width={15} height={15} /></a>
        </nav>
      </div>

      {/* ---- Hero ---- */}
      <header className={styles.container}>
        <div className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <Reveal><span className={`${styles.eyebrow} ${styles.red}`}>Maritime-grade software &amp; AI · Est. 2025</span></Reveal>
              <Reveal delay={60}>
                <h1 className={styles.heroTitle}>
                  Maritime software.
                  <span className={styles.accentGrad}>Shipped fast.</span>
                </h1>
              </Reveal>
              <Reveal delay={120}>
                <p className={styles.heroSub}>
                  We build the platforms maritime surveyors, underwriters and registries actually run on — then stay on to grow them. Real systems, in production, not prototypes.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <div className={styles.heroCtas}>
                  <a href="#work" className={styles.btnPrimary}>See the work <IconArrowRight className={styles.arrow} width={15} height={15} /></a>
                  <a href="#contact" className={styles.btnIgnite}>Start a project <IconArrowRight className={styles.arrow} width={15} height={15} /></a>
                </div>
              </Reveal>
              <Reveal delay={240}>
                <div className={styles.awards}>
                  <div className={styles.award}>
                    <div className={styles.awardLogo}><img src={`${BRAND}/alibaba-cloud.png`} alt="Alibaba Cloud" /></div>
                    <div className={styles.awardNum}><span className={styles.ig}>1st</span> place</div>
                    <div className={styles.awardLabel}>Alibaba Cloud Hackathon</div>
                    <div className={styles.awardSub}>2025 · first place</div>
                  </div>
                  <div className={styles.award}>
                    <div className={styles.awardNum}><em>8</em></div>
                    <div className={styles.awardLabel}>Systems in the studio</div>
                    <div className={styles.awardSub}>maritime + AI</div>
                  </div>
                  <div className={styles.award}>
                    <div className={styles.awardNum}>3</div>
                    <div className={styles.awardLabel}>Live or in pilot</div>
                    <div className={styles.awardSub}>in production</div>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={160}><HeroShowcase /></Reveal>
          </div>
        </div>
      </header>

      {/* ---- Explore intro ---- */}
      <section id="work" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>Selected work</span>
          <h2 className={styles.sectionIntroTitle} style={{ marginTop: 16 }}>
            Platforms the maritime industry <span className={styles.accent}>runs on.</span>
          </h2>
        </Reveal>
      </section>

      {/* ---- Per-project sections ---- */}
      {PROJECTS.map((p, i) => (
        <section key={p.key} className={`${styles.container} ${styles.project} ${i % 2 === 1 ? styles.flip : ''}`}>
          <div className={styles.projectGrid}>
            <Reveal className={styles.projectBody}>
              <div className={styles.projIndex}>
                <span className={styles.pLogo}>
                  {p.logo ? <img src={p.logo} alt="" /> : <span className={styles.initials}>{p.initials}</span>}
                </span>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')}</span> · {p.cat}
              </div>
              <h2 className={styles.projTitle}>
                {p.line1}
                <span className={i % 2 === 0 ? styles.accent : styles.accentR}>{p.accent}</span>
              </h2>
              <p className={styles.projBlurb}>{p.blurb}</p>
              <div className={styles.projMeta}>
                {p.chips.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
              </div>
              <div className={styles.projLinks}>
                <StatusTag status={p.status} />
                <WorkLink link={p.link} />
              </div>
            </Reveal>
            <Reveal className={styles.projectVisual} delay={80}>
              <div className={styles.projVisualWrap} data-sp>
                <div className={styles.projFrame}>
                  <div className={styles.projFrameBar}><span className={styles.projFrameDot} /><span className={styles.projFrameDot} /><span className={styles.projFrameDot} /></div>
                  {p.shot ? <img className={styles.projShot} src={p.shot} alt={`${p.line1} ${p.accent}`} loading="lazy" /> : <div className={styles.projPoster}>Screenshot on the way</div>}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      {/* ---- More projects ---- */}
      <section id="more" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>Shipped &amp; live</span>
          <h2 className={styles.sectionIntroTitle} style={{ marginTop: 16 }}>More from the studio.</h2>
        </Reveal>
        <div className={styles.grid3}>
          {MORE.map((m) => (
            <Reveal key={m.key}>
              <a className={styles.miniCard} href={m.href} target="_blank" rel="noopener noreferrer" style={{ display: 'block' }}>
                <div className={styles.miniShot}><img src={m.shot} alt={`${m.name} — live site`} loading="lazy" /></div>
                <div className={styles.miniHead}>
                  <span className={styles.miniLogo}><img src={m.logo} alt="" /></span>
                  <div>
                    <div className={styles.miniName}>{m.name}</div>
                    <div className={styles.miniCat}>{m.cat}</div>
                  </div>
                </div>
                <p className={styles.miniBlurb}>{m.blurb}</p>
                <div className={styles.miniFoot}>
                  <span className={styles.linkLive}>{m.host} <IconArrowRight className={styles.arrow} width={14} height={14} /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Supporting institutions ---- */}
      <section id="partners" className={`${styles.container} ${styles.inst}`}>
        <Reveal className={styles.instTop}>
          <div>
            <span className={styles.eyebrow}>Partners &amp; platforms</span>
            <h2 className={styles.sectionIntroTitle} style={{ marginTop: 16, fontSize: 'clamp(28px, 3.4vw, 42px)' }}>
              Teams we build <span className={styles.accentR}>for &amp; with.</span>
            </h2>
          </div>
          <p className={styles.instNote}>Operators, platforms and institutions our systems are built for, deployed with, or recognised by.</p>
        </Reveal>
        <Reveal>
          <div className={styles.instStrip}>
            {INSTITUTIONS.map((it) => (
              <div key={it.name} className={styles.instItem}>
                <span className={`${styles.instLogo} ${it.emblem ? styles.emblem : ''}`}><img src={it.logo} alt={it.name} loading="lazy" /></span>
                <span className={styles.instCap}>
                  <span className={styles.instName}>{it.name}</span>
                  <span className={styles.instRole}>{it.role}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---- Award feature: Alibaba Cloud Hackathon 2025, 1st place ---- */}
      <section id="awards" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 72 }}>
        <Reveal className={styles.sectionHead}>
          <span className={`${styles.eyebrow} ${styles.red}`}>Awards &amp; recognition</span>
          <h2 className={styles.sectionIntroTitle} style={{ marginTop: 16 }}>The wins, <span className={styles.accentR}>in the open.</span></h2>
        </Reveal>
        <Reveal>
          <div className={styles.awardFeature}>
            <div className={styles.afGrid}>
              <div className={styles.afLeft}>
                <span className={styles.afRibbon}>Alibaba Cloud Hackathon · 2025</span>
                <div className={styles.afPlace}>1st <span className={styles.accentR}>place.</span></div>
                <div className={styles.afLogo}><img src={`${BRAND}/alibaba-cloud.png`} alt="Alibaba Cloud" /></div>
                <p className={styles.afDesc}>First place at the 2025 Alibaba Cloud Hackathon — conceived, built and shipped on Alibaba Cloud under a hard deadline.</p>
                <div className={styles.afChips}>
                  <span className={styles.chip}>Shipped on Alibaba Cloud</span>
                  <span className={styles.chip}>Built under deadline</span>
                  <span className={styles.chip}>Walkthrough on request</span>
                </div>
              </div>
              <div className={styles.afRight}>
                <div className={styles.afGallery}>
                  <div className={`${styles.afPlaceholder} ${styles.afPlaceholderWide}`}><span>Application screenshots<br />drop in here</span></div>
                  <div className={styles.afPlaceholder}><span>The build</span></div>
                  <div className={styles.afPlaceholder}><span>What we shipped</span></div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Stories (owner-supplied placeholder) ---- */}
      <section id="studio" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>The studio</span>
          <h2 className={styles.sectionIntroTitle} style={{ marginTop: 16 }}>The stories <span className={styles.accent}>behind the work.</span></h2>
        </Reveal>
        <Reveal>
          <div className={styles.placeholder}>
            <h3>Studio &amp; stories go here</h3>
            <p>Founders (Husayn Gokal · clients &amp; engineering, Musab Bin Umair · business &amp; growth) and the stories behind the builds — send the detail and I’ll lay it out.</p>
          </div>
        </Reveal>
      </section>

      {/* ---- Contact ---- */}
      <section id="contact" className={`${styles.container} ${styles.contact}`}>
        <Reveal>
          <span className={styles.eyebrow} style={{ justifyContent: 'center' }}>Start a project</span>
          <h2 className={styles.contactTitle} style={{ marginTop: 20 }}>
            What should we <span className={styles.accentGrad}>build next?</span>
          </h2>
          <p className={styles.contactSub}>Tell us the process you want to put on rails. We’ll come back with how we’d approach it and what it takes to ship.</p>
          <div className={styles.contactCtas}>
            <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer" className={styles.btnPrimary}>Book a 20-min call <IconArrowRight className={styles.arrow} width={15} height={15} /></a>
            <a href="mailto:husayn@husayngokal.com" className={styles.btnGhost}>husayn@husayngokal.com</a>
          </div>
        </Reveal>
      </section>

      {/* ---- Footer ---- */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <span className={styles.footerTag}>© {new Date().getFullYear()} TecFast Ventures — maritime-grade software &amp; AI.</span>
            <div className={styles.footerLinks}>
              <a href="#work">The work</a>
              <a href="#contact">Contact</a>
              <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer">Book a call</a>
              <Link href="/">husayn gokal.</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* ---- floating docks ---- */}
      <div className={styles.contactDock}>
        <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer" className={`${styles.dockPill} ${styles.dockPrimary}`}>Book a call <IconArrowRight className={styles.arrow} width={14} height={14} /></a>
        <a href="mailto:husayn@husayngokal.com" className={`${styles.dockPill} ${styles.dockGhost}`}>Email <IconArrowRight className={styles.arrow} width={14} height={14} /></a>
      </div>
      <div className={styles.motionDock}><MotionToggle /></div>
      <ScrollFX />
    </>
  );
}
