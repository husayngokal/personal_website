import Link from 'next/link';
import { Reveal } from '@/components/tecfast/Reveal';
import { HeroStage } from '@/components/tecfast/HeroShowcase';
import { NavHeader } from '@/components/tecfast/NavHeader';
import { ScrollFX } from '@/components/tecfast/ScrollFX';
import { ProjectGallery, type GalleryView } from '@/components/tecfast/ProjectGallery';
import { ProjectBrief, type BriefDetail } from '@/components/tecfast/ProjectBrief';
import { IconArrowDown, IconArrowUpRight } from '@/components/tecfast/marks';
import styles from './tecfast.module.css';

export const metadata = {
  title: { absolute: 'TecFast Ventures | Software & AI for regulated industries' },
};

const BRAND = '/tecfast/brand';
const SHOTS = '/tecfast/shots';

type Link2 = { kind: 'live'; href: string; label: string } | { kind: 'request' };

type Project = {
  key: string;
  worldClass: string;
  name: string;
  logo: string;
  markClass?: 'seal';
  line1: string;
  accent: string;
  cat: string;
  status: 'live' | 'build';
  blurb: string;
  chips: string[];
  link: Link2;
  views: GalleryView[];
  fit?: 'cover' | 'natural';
  brief: BriefDetail;
};

const PROJECTS: Project[] = [
  {
    key: 'datum',
    worldClass: styles.worldDatum,
    name: 'Datum',
    logo: `${BRAND}/datum.png`,
    line1: 'Every survey.',
    accent: 'One system.',
    cat: 'Marine survey platform',
    status: 'build',
    blurb:
      'A multi-tenant platform for marine warranty and casualty surveyors. Job intake, structured field capture on site, and clean report generation in one place, with strict per-tenant data isolation so each firm’s work stays its own.',
    chips: ['Next.js', 'Postgres RLS', 'Multi-tenant', 'AI reports'],
    link: { kind: 'request' },
    views: [{ label: 'Survey Workspace', src: `${SHOTS}/datum.webp` }],
    brief: {
      deployment: 'Multi-tenant cloud with row-level tenant isolation (Postgres RLS)',
      compliance: 'Strict per-firm data segregation & immutable finalised survey records',
      deliverable: 'Structured field capture, vessel particulars extraction & Word/PDF reports',
    },
  },
  {
    key: 'slipwise',
    worldClass: styles.worldSlipwise,
    name: 'Slipwise',
    logo: `${BRAND}/slipwise/slipwise-mark.png`,
    line1: 'War-risk cover.',
    accent: 'Bound faster.',
    cat: 'Marine war-risk underwriting',
    status: 'build',
    blurb:
      'A quote-to-bind workflow for marine war, strikes and political-risk cover. Structured submissions, voyage war-zones, rating and documents, with an AI agent assisting the underwriter. A spreadsheet and email process becomes one auditable pipeline.',
    chips: ['NestJS', 'TypeScript', 'AI agent', 'Underwriting'],
    link: { kind: 'request' },
    views: [
      { label: 'War-Risk Indication', src: `${SHOTS}/slipwise.webp` },
      { label: 'Vessel & Sanctions View', src: `${SHOTS}/slipwise-amphitrite.webp` },
    ],
    brief: {
      deployment: 'Dedicated MGA & underwriter workbench (NestJS + TypeScript)',
      compliance: 'Full quote-to-bind audit trail, listed-zone mapping & commission split ledger',
      deliverable: 'Automated submission triage, war-zone rating & policy documentation',
    },
  },
  {
    key: 'mpie',
    worldClass: styles.worldMpie,
    name: 'MPIE',
    logo: `${BRAND}/mali-seal.png`,
    markClass: 'seal',
    line1: 'Every device.',
    accent: 'Declared & cleared.',
    cat: 'Customs enforcement demonstrator',
    status: 'live',
    blurb:
      'A mobile-phone import-duty enforcement platform with public IMEI lookup, device declaration and mobile-money payment, plus a customs console for census, fraud, enforcement and compliance. A bilingual (FR / EN) stage-one demonstrator on simulated data.',
    chips: ['Go', 'IMEI / customs', 'Mobile money', 'FR / EN'],
    link: { kind: 'live', href: 'https://mpie.husayngokal.com', label: 'mpie.husayngokal.com' },
    views: [
      { label: 'Customs Console', src: `${SHOTS}/mpie.webp` },
      { label: 'Public IMEI Lookup', src: `${SHOTS}/mpie-lookup.webp` },
      { label: 'Mobile-Money Duty', src: `${SHOTS}/mpie-pay.webp` },
    ],
    brief: {
      deployment: 'High-throughput Go backend with bilingual FR / EN public & customs portals',
      compliance: 'TAC dictionary validation, IMEI status tracking & audit-logged enforcement',
      deliverable: 'Public declaration portal, mobile-money settlement & customs fraud console',
    },
  },
  {
    key: 'kedge',
    worldClass: styles.worldKedge,
    name: 'Kedge',
    logo: `${BRAND}/kedge.png`,
    line1: 'Mooring analysis.',
    accent: 'In-house.',
    cat: 'Spread-mooring analysis',
    status: 'build',
    blurb:
      'A quasi-static spread-mooring workbench with a catenary solver, vessel equilibrium under wind, current and waves, per-line tensions and safety factors to API RP 2SK, intact and damaged conditions, a 360° capability rose and one-click report export. Built to replace costly per-seat incumbent tools.',
    chips: ['React', 'Catenary solver', 'API RP 2SK', 'Windows app'],
    link: { kind: 'request' },
    views: [
      { label: 'Catenary & Equilibrium', src: `${SHOTS}/kedge.webp` },
      { label: '360° Capability Rose', src: `${SHOTS}/kedge-rose.webp` },
      { label: 'API RP 2SK Report', src: `${SHOTS}/kedge-report.webp` },
    ],
    brief: {
      deployment: 'Offline-capable desktop engineering workbench for naval architects',
      compliance: 'API RP 2SK intact & one-line-damaged safety factor verification',
      deliverable: 'Multi-segment catenary solver, 360° heading sweep & engineering report export',
    },
  },
  {
    key: 'endorsements',
    worldClass: styles.worldEndorsements,
    name: 'Endorsements',
    logo: `${BRAND}/adoms-flag.png`,
    markClass: 'seal',
    line1: 'Seafarer endorsements.',
    accent: 'Filed for you.',
    cat: 'Flag-State certificate AI',
    status: 'build',
    blurb:
      'Automates seafarer certificate-of-competency endorsements for a flag-State registry. A local PII shield masks personal data before anything reaches a model and restores it after, so names and document numbers never leave the perimeter.',
    chips: ['AI agent', 'Local PII shield', 'Flag-State', 'Workflow'],
    link: { kind: 'request' },
    views: [{ label: 'Registry Filing Console', src: `${SHOTS}/endorsements.webp` }],
    brief: {
      deployment: 'Session-isolated browser automation with local PII redaction proxy',
      compliance: 'Zero credential storage & personal identifiers masked before model inference',
      deliverable: 'Automated STCW certificate verification & flag-State endorsement filing',
    },
  },
  {
    key: 'risk',
    worldClass: styles.worldRisk,
    name: 'Risk Matrix',
    logo: `${BRAND}/adoms-coat.png`,
    markClass: 'seal',
    line1: 'Pre-registration risk.',
    accent: 'Scored in minutes.',
    cat: 'On-prem due-diligence',
    status: 'build',
    blurb:
      'A risk-matrix portal for vessel pre-registration due diligence. Equasis, UN / UK / US / EU sanctions and shadow-fleet checks, weighted scoring and an AI OSINT sanity check, all running on-premises inside the organisation’s own network.',
    chips: ['On-prem', 'Sanctions screening', 'AI OSINT', 'Scoring'],
    link: { kind: 'request' },
    views: [{ label: 'Due-Diligence Report', src: `${SHOTS}/risk.webp` }],
    fit: 'natural',
    brief: {
      deployment: 'Air-gapped / on-premises deployment inside the registry’s own network',
      compliance: 'Cross-checks Equasis, UN/UK/US/EU sanctions, UANI Ghost Armada & IMO GISIS',
      deliverable: 'Weighted risk score, OSINT sanity check & downloadable .docx dossier',
    },
  },
];

const MORE = [
  {
    key: 'constellation',
    logo: `${BRAND}/constellation.png`,
    name: 'Constellation Marine Services',
    cat: 'Multilingual production site',
    host: 'constellationms.com',
    href: 'https://constellationms.com',
    shot: `${SHOTS}/constellation.webp`,
    blurb:
      'A multilingual marketing and services site in production, content-managed, fast and built to run in several languages including right-to-left.',
  },
  {
    key: 'yacht',
    logo: `${BRAND}/yacht.png`,
    name: 'The Yacht Surveyors',
    cat: 'Multilingual production site',
    host: 'theyachtsurveyors.com',
    href: 'https://theyachtsurveyors.com',
    shot: `${SHOTS}/yacht.webp`,
    blurb:
      'A production marketing site for a yacht-survey practice on the same content-managed, multilingual foundation, tuned to its own brand.',
  },
  {
    key: 'fujairah',
    logo: `${BRAND}/fujairah.png`,
    name: 'Ship Surveyors Fujairah',
    cat: 'Production marketing site',
    host: 'shipsurveyorsfujairah.com',
    href: 'https://shipsurveyorsfujairah.com',
    shot: `${SHOTS}/fujairah.webp`,
    blurb:
      'An independent marine-surveying practice in Fujairah, UAE, with a fast, content-managed site covering cargo, hull, bunker and offshore survey services.',
  },
];

const INSTITUTIONS: { name: string; role: string; logo: string; emblem?: boolean }[] = [
  { name: 'Alibaba Cloud', role: 'Cloud platform', logo: `${BRAND}/alibaba-cloud.png` },
  { name: 'Constellation Marine', role: 'Survey & inspection group', logo: `${BRAND}/constellation.png`, emblem: true },
  { name: 'ADOMS', role: 'Antigua & Barbuda flag State', logo: `${BRAND}/adoms-registry.png` },
];

function StatusTag({ status }: { status: 'live' | 'build' }) {
  return (
    <span className={`${styles.statusTag} ${status === 'build' ? styles.build : ''}`}>
      {status === 'live' ? 'Live demo' : 'In build'}
    </span>
  );
}

function WorkLink({ link }: { link: Link2 }) {
  if (link.kind === 'live') {
    return (
      <a className={styles.linkLive} href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label} <IconArrowUpRight className={styles.arrow} width={15} height={15} />
      </a>
    );
  }
  return (
    <a className={styles.linkRequest} href="#contact">
      Request live walkthrough <IconArrowUpRight className={styles.arrow} width={14} height={14} />
    </a>
  );
}

export default function TecFastPage() {
  return (
    <>
      <div className={styles.orbs} aria-hidden>
        <span className={`${styles.orb} ${styles.orb1}`} />
        <span className={`${styles.orb} ${styles.orb2}`} />
      </div>

      <NavHeader />

      {/* ---- Hero ---- */}
      <header className={styles.heroBand}>
        <div className={styles.container}>
          <div className={styles.hero}>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <Reveal>
                  <h1 className={styles.heroTitle}>
                    Software for
                    <span className={styles.accentGrad}>regulated industries.</span>
                  </h1>
                </Reveal>
                <Reveal delay={120}>
                  <p className={styles.heroSub}>
                    We build the platforms that compliance-heavy teams actually run on: marine surveyors, underwriters, flag-State registries, customs authorities. Real, seriously engineered systems, some live and most in active build.
                  </p>
                </Reveal>
                <Reveal delay={180}>
                  <div className={styles.heroCtas}>
                    <a href="#work" className={styles.btnPrimary}>
                      Explore the work <IconArrowDown className={styles.arrow} width={15} height={15} />
                    </a>
                    <a href="#contact" className={styles.btnGhost}>
                      Start a project <IconArrowUpRight className={styles.arrow} width={15} height={15} />
                    </a>
                  </div>
                </Reveal>
                <Reveal delay={240}>
                  <div className={styles.awards}>
                    <div className={styles.award}>
                      <div className={styles.awardNum}><em>8</em></div>
                      <div className={styles.awardLabel}>Systems in the studio</div>
                      <div className={styles.awardSub}>compliance + AI</div>
                    </div>
                    <div className={styles.award}>
                      <div className={styles.awardNum}>30%</div>
                      <div className={styles.awardLabel}>Lower operating costs</div>
                      <div className={styles.awardSub}>up to, for client teams</div>
                    </div>
                    <div className={styles.award}>
                      <div className={styles.awardNum}>15+</div>
                      <div className={styles.awardLabel}>Sanctions &amp; compliance checks</div>
                      <div className={styles.awardSub}>UN, UK, US, EU + more</div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <HeroStage />
            </div>
          </div>
        </div>
      </header>

      {/* ---- Explore intro ---- */}
      <section id="work" className={`${styles.container} ${styles.exploreIntro}`}>
        <Reveal>
          <h2 className={styles.exploreTitle}>
            <span className={styles.exploreLine1}>Explore the platforms.</span>
            <span className={styles.exploreLine2}>Inspect the interfaces.</span>
            <span className={styles.exploreLine3}>Built to stay running.</span>
          </h2>
        </Reveal>
      </section>

      {/* ---- Per-project atmospheric worlds ---- */}
      {PROJECTS.map((p, i) => (
        <section
          key={p.key}
          id={`proj-${p.key}`}
          className={`${styles.worldBand} ${p.worldClass}`}
        >
          <div className={styles.worldGridBg} aria-hidden />
          <div className={styles.container}>
            <div className={styles.worldTopBar}>
              <div className={styles.projIndex}>
                <span className={styles.num}>{String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span>
                <span>{p.cat}</span>
              </div>
              <StatusTag status={p.status} />
            </div>

            <div className={`${styles.projRow} ${i % 2 === 1 ? styles.projReverse : ''}`}>
              <div className={styles.projCopy}>
                <Reveal>
                  <div className={styles.projLockup}>
                    <span className={`${styles.projMark} ${p.markClass ? styles.seal : ''}`}>
                      <img src={p.logo} alt="" aria-hidden />
                    </span>
                    <span className={styles.projWord}>{p.name}</span>
                  </div>
                  <h2 className={styles.projTitle}>
                    <span className={styles.srOnly}>{p.name}: </span>
                    {p.line1}
                    <span className={styles.worldAccent}>{p.accent}</span>
                  </h2>
                  <p className={styles.projBlurb}>{p.blurb}</p>
                  <div className={styles.projMeta}>
                    {p.chips.map((c) => <span key={c} className={styles.chip}>{c}</span>)}
                  </div>
                  <div className={styles.projLinks}>
                    <WorkLink link={p.link} />
                  </div>
                  <ProjectBrief detail={p.brief} />
                </Reveal>
              </div>

              <div className={styles.projViz}>
                <Reveal delay={90}>
                  <ProjectGallery
                    views={p.views}
                    alt={`${p.name}: ${p.line1} ${p.accent}`}
                    fit={p.fit}
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ---- What we build & run (capabilities) ---- */}
      <section id="services" className={styles.servicesBand}>
        <div className={`${styles.container} ${styles.section}`}>
          <Reveal className={styles.sectionHead}>
            <h2 className={styles.sectionIntroTitle}>
              What we <span className={styles.accent}>build &amp; run.</span>
            </h2>
            <p className={styles.sectionLede}>
              Beyond the flagship platforms, TecFast is a full-stack studio. We design, build and automate software, and we carry the compliance and security weight that regulated work demands, from data-protection law to cyber audits.
            </p>
          </Reveal>
          <Reveal>
            <div className={styles.capGrid}>
              <div className={styles.capCol}>
                <h3 className={styles.capHead}>Build</h3>
                <ul className={styles.capList}>
                  <li className={styles.capItem}>App development <span>web, mobile &amp; desktop</span></li>
                  <li className={styles.capItem}>Website development <span>multilingual, RTL</span></li>
                  <li className={styles.capItem}>Product &amp; multi-tenant SaaS</li>
                  <li className={styles.capItem}>ERP development &amp; management</li>
                  <li className={styles.capItem}>3PL &amp; logistics engineering</li>
                  <li className={styles.capItem}>AI development <span>agents, OSINT, document automation</span></li>
                  <li className={styles.capItem}>Automations &amp; RPA <span>browser, workflow, data pipelines</span></li>
                  <li className={styles.capItem}>White-labelled products</li>
                </ul>
              </div>
              <div className={styles.capCol}>
                <h3 className={styles.capHead}>Comply &amp; secure</h3>
                <ul className={styles.capList}>
                  <li className={styles.capItem}>GDPR-compliant development</li>
                  <li className={styles.capItem}>PDPL-compliant development</li>
                  <li className={styles.capItem}>Masking &amp; anonymization layers</li>
                  <li className={styles.capItem}>Sanctions &amp; watchlist screening</li>
                  <li className={styles.capItem}>On-prem &amp; air-gapped systems</li>
                  <li className={styles.capItem}>Cyber audits <span>SOC 1–3, ISO 27001, PCI DSS, HITRUST, CMMC</span></li>
                </ul>
              </div>
              <div className={styles.capCol}>
                <h3 className={styles.capHead}>Operate</h3>
                <ul className={styles.capList}>
                  <li className={styles.capItem}>Department as a Service <span>DaaS</span></li>
                  <li className={styles.capItem}>Business process outsourcing <span>BPO</span></li>
                  <li className={styles.capItem}>Managed platforms <span>run, maintain, support</span></li>
                  <li className={styles.capItem}>Integrations <span>payments, registries, data sources</span></li>
                  <li className={styles.capItem}>Government &amp; public-sector platforms</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- How it works (process) ---- */}
      <section id="process" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <h2 className={styles.sectionIntroTitle}>
            How it <span className={styles.accent}>works.</span>
          </h2>
          <p className={styles.sectionLede}>
            A tight, senior loop from the first call to a system your team runs on. No brief thrown over a wall, no handover-and-vanish.
          </p>
        </Reveal>
        <Reveal>
          <div className={styles.processGrid}>
            <div className={styles.processStep}>
              <div className={styles.stepNum}>01</div>
              <h3 className={styles.stepTitle}>Scope</h3>
              <p className={styles.stepBody}>We map the process, its constraints and the compliance it has to meet, and agree exactly what “done” looks like.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNum}>02</div>
              <h3 className={styles.stepTitle}>Architect</h3>
              <p className={styles.stepBody}>We design the system with the compliance boundary built in from day one: isolation, masking, audit trails, on-prem where it belongs.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNum}>03</div>
              <h3 className={styles.stepTitle}>Build &amp; ship</h3>
              <p className={styles.stepBody}>We build in short loops, close to the people who will use it, and deploy where it has to live: cloud, on-prem or air-gapped.</p>
            </div>
            <div className={styles.processStep}>
              <div className={styles.stepNum}>04</div>
              <h3 className={styles.stepTitle}>Run &amp; scale</h3>
              <p className={styles.stepBody}>We wire in the registries and data sources, keep it running and grow it, staying accountable for uptime, not just delivery.</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- More projects ---- */}
      <section id="more" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <h2 className={styles.sectionIntroTitle}>
            More from <span className={styles.accent}>the studio.</span>
          </h2>
        </Reveal>
        <div className={styles.grid3}>
          {MORE.map((m) => (
            <Reveal key={m.key}>
              <a className={styles.miniCard} href={m.href} target="_blank" rel="noopener noreferrer">
                <div className={styles.miniShot}>
                  <img src={m.shot} alt={`${m.name} live site`} loading="lazy" />
                </div>
                <div className={styles.miniHead}>
                  <span className={styles.miniLogo}><img src={m.logo} alt="" /></span>
                  <div>
                    <div className={styles.miniName}>{m.name}</div>
                    <div className={styles.miniCat}>{m.cat}</div>
                  </div>
                </div>
                <p className={styles.miniBlurb}>{m.blurb}</p>
                <div className={styles.miniFoot}>
                  <span className={styles.linkLive}>
                    {m.host} <IconArrowUpRight className={styles.arrow} width={14} height={14} />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Supporting institutions ---- */}
      <section id="partners" className={styles.instBand}>
        <div className={`${styles.container} ${styles.inst}`}>
          <Reveal className={styles.instTop}>
            <div>
              <h2 className={styles.sectionIntroTitle} style={{ fontSize: 'clamp(30px, 3.6vw, 44px)' }}>
                Teams we build <span className={styles.accentR}>for &amp; with.</span>
              </h2>
            </div>
            <p className={styles.instNote}>
              Operators, platforms and institutions our systems are built for, deployed with or recognised by.
            </p>
          </Reveal>
          <Reveal>
            <div className={styles.instStrip}>
              {INSTITUTIONS.map((it) => (
                <div key={it.name} className={styles.instItem}>
                  <span className={`${styles.instLogo} ${it.emblem ? styles.emblem : ''}`}>
                    <img src={it.logo} alt="" loading="lazy" />
                  </span>
                  <span className={styles.instCap}>
                    <span className={styles.instName}>{it.name}</span>
                    <span className={styles.instRole}>{it.role}</span>
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Studio ---- */}
      <section id="studio" className={`${styles.container} ${styles.section} ${styles.studioSection}`}>
        <img
          src="/tecfast/brand/tfv-mark-dark.png"
          alt=""
          aria-hidden
          className={styles.studioWatermark}
        />
        <Reveal className={styles.sectionHead}>
          <h2 className={styles.sectionIntroTitle}>
            Who’s behind <span className={styles.accent}>the work.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className={styles.studioGrid}>
            <p className={styles.studioLead}>
              TecFast Ventures is a software studio that designs, builds and runs compliance-grade software and AI for teams in regulated industries. Founded in 2025, we work as a small senior team, close to the people who use what we ship and accountable for keeping it running.
            </p>
            <div className={styles.founders}>
              <div className={styles.founder}>
                <span className={styles.founderInitial} aria-hidden>HG</span>
                <div>
                  <div className={styles.founderName}>Husayn Gokal</div>
                  <div className={styles.founderRole}>Clients &amp; engineering</div>
                </div>
              </div>
              <div className={styles.founder}>
                <span className={styles.founderInitial} aria-hidden>MU</span>
                <div>
                  <div className={styles.founderName}>Musab Bin Umair</div>
                  <div className={styles.founderRole}>Business &amp; growth</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Recognition / awards ---- */}
      <section id="recognition" className={`${styles.container} ${styles.section}`} style={{ paddingTop: 0 }}>
        <Reveal className={styles.sectionHead}>
          <h2 className={styles.sectionIntroTitle} style={{ fontSize: 'clamp(30px, 3.6vw, 44px)' }}>
            On the <span className={styles.accentR}>record.</span>
          </h2>
        </Reveal>
        <Reveal>
          <div className={styles.recoGrid}>
            <div className={styles.recoItem}>
              <span className={styles.recoLogo}><img src={`${BRAND}/alibaba-cloud.png`} alt="" /></span>
              <div className={styles.recoKind}>1st place</div>
              <div className={styles.recoHead}>Alibaba Cloud Hackathon</div>
              <div className={styles.recoYear}>2025</div>
            </div>
            <div className={styles.recoItem}>
              <div className={styles.recoKind}>Trainer</div>
              <div className={styles.recoHead}>Zayed University</div>
              <div className={styles.recoOrg}>College of Interdisciplinary Studies (CIS)</div>
              <div className={styles.recoYear}>2023</div>
            </div>
            <div className={styles.recoItem}>
              <div className={styles.recoKind}>Speaker</div>
              <div className={styles.recoHead}>Offshore Jack Up ME</div>
              <div className={styles.recoOrg}>14th OJME</div>
              <div className={styles.recoYear}>2026</div>
            </div>
            <div className={styles.recoItem}>
              <div className={styles.recoKind}>Ambassador</div>
              <div className={styles.recoHead}>CodersHQ</div>
              <div className={styles.recoOrg}>Outstanding Engagement Award</div>
              <div className={styles.recoYear}>2023</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Contact ---- */}
      <section id="contact" className={`${styles.container} ${styles.contact}`}>
        <Reveal>
          <h2 className={styles.contactTitle}>
            What should we <span className={styles.accentGrad}>build next?</span>
          </h2>
          <p className={styles.contactSub}>
            Tell us the process you want to put on rails. We’ll come back with how we’d approach it and what it takes to ship.
          </p>
          <div className={styles.contactCtas}>
            <a
              href="https://cal.com/tecfast/20min"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnPrimary}
            >
              Book a 20-min call <IconArrowUpRight className={styles.arrow} width={15} height={15} />
            </a>
            <a href="mailto:husayn@husayngokal.com" className={styles.btnGhost}>
              husayn@husayngokal.com
            </a>
          </div>
        </Reveal>
      </section>

      {/* ---- Footer ---- */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerBrand}>
              <img src="/tecfast/brand/tfv-mark-dark.png" alt="TFV" className={styles.footerMark} />
              <span className={styles.footerTag}>
                © {new Date().getFullYear()} TecFast Ventures. Software &amp; AI for regulated industries.
              </span>
            </div>
            <div className={styles.footerLinks}>
              <a href="#work">The work</a>
              <a href="#studio">Studio</a>
              <a href="#contact">Contact</a>
              <a href="https://cal.com/tecfast/20min" target="_blank" rel="noopener noreferrer">Book a call</a>
              <Link href="/">husayn gokal.</Link>
            </div>
          </div>
        </div>
      </footer>

      <ScrollFX />
    </>
  );
}
