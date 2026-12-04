import Link from 'next/link';
import { Reveal } from '@/components/tecfast/Reveal';
import { SpotlightCard } from '@/components/tecfast/SpotlightCard';
import {
  IconBolt, IconCode, IconShield, IconChat, IconCube, IconSpark, IconCompass, IconArrowRight,
} from '@/components/tecfast/marks';
import styles from './tecfast.module.css';

/*
 * TecFast — company landing page (first pass).
 *
 * A full company homepage, equal weight across positioning, services,
 * work, the founders, and contact. The look is a deliberate break from the
 * personal site: dark, animated, product-register. It is TOKEN-DRIVEN, so
 * when the real TecFast logo / palette lands, retuning the tokens at the
 * top of tecfast.module.css re-skins all of this without touching the
 * structure here.
 *
 * HONESTY / PLACEHOLDERS: no products, clients, or performance numbers are
 * invented. The "Work" section is intentionally empty (WORK = []) and shows
 * a placeholder until the real venture list is supplied. Founder bios,
 * service copy, and the contact address are first-draft placeholders marked
 * for replacement. Nothing here claims to be a finished record.
 */

export const metadata = { title: { absolute: 'TecFast Ventures — Software studio and venture builder' } };

/* ---- Content (first-draft; edit freely) ----------------------------- */

const STACK = [
  'TypeScript', 'Python', 'Next.js', 'React Native', 'Node', 'Postgres',
  'LLM agents', 'MCP', 'Tool use', 'RAG', 'AWS', 'Vercel', 'Supabase', 'Rust',
];

const SERVICES = [
  {
    icon: IconCode,
    title: 'Product engineering',
    body: 'Full-stack web and mobile, from a blank repo to something in users’ hands. We own the build, not just the advice.',
    tags: ['Web', 'Mobile', 'APIs'],
  },
  {
    icon: IconSpark,
    title: 'AI and agents',
    body: 'LLM products that actually do work: tool use, MCP, retrieval, and the autonomy layer around them. Where most of our thesis lives.',
    tags: ['Agents', 'MCP', 'Autonomy'],
  },
  {
    icon: IconCompass,
    title: 'Consulting and architecture',
    body: 'Fractional engineering leadership and system design for teams that need senior judgement before they commit to a direction.',
    tags: ['B2B', 'B2C', 'Advisory'],
  },
  {
    icon: IconCube,
    title: 'MVP to scale',
    body: 'Validate fast, then harden. We ship a sharp first version and stay on to grow it rather than handing over a prototype that rots.',
    tags: ['Prototype', 'Launch', 'Grow'],
  },
  {
    icon: IconShield,
    title: 'Security and reliability',
    body: 'Secure-by-default engineering from a security background: auth, data handling, and the review that keeps a launch from becoming a liability.',
    tags: ['AppSec', 'Review', 'Hardening'],
  },
  {
    icon: IconChat,
    title: 'Content and growth',
    body: 'The story around the software: a podcast, writing, and go-to-market that treats distribution as part of the build, not an afterthought.',
    tags: ['Podcast', 'Content', 'GTM'],
  },
];

/* Ventures / selected work. Intentionally empty until the real list is
   supplied (user is sending it separately). When populated, each item is
   { mark, name, category, status: 'live' | 'building', blurb, href? }. */
const WORK: {
  mark: string; name: string; category: string;
  status: 'live' | 'building'; blurb: string; href?: string;
}[] = [];

const PROCESS = [
  { title: 'Scope', body: 'A short, paid discovery that turns a fuzzy ask into a build you can actually commit to: the problem, the smallest valuable version, and a fixed first milestone.' },
  { title: 'Design', body: 'Architecture and interface decided together before a line of product code. You see the shape, the trade-offs, and the plan, not a surprise at the end.' },
  { title: 'Build', body: 'Weekly, visible progress in a real environment. You are never guessing how it is going: the work is in front of you as it moves.' },
  { title: 'Ship and iterate', body: 'We launch, watch how it behaves with real users, and keep going. The relationship is built to continue, not to end at handover.' },
];

const FOUNDERS = [
  {
    initials: 'HG',
    name: 'Husayn Gokal',
    role: 'Founder, engineering and AI',
    bio: 'Builds across software, AI, and security. Writes and ships in the open at husayngokal.com. Leads product engineering and the agent work at TecFast Ventures.',
  },
  {
    initials: 'M',
    name: 'Musab',
    role: 'Co-founder, delivery and business',
    bio: 'Long-time collaborator and co-founder. Runs delivery, client relationships, and the business side so the engineering can stay focused. [Bio placeholder, send me the details.]',
  },
];

export default function TecFastPage() {
  return (
    <>
      {/* ---- Nav --------------------------------------------------- */}
      <div className={styles.navTop}>
        <nav className={styles.nav} aria-label="TecFast Ventures">
          <Link href="/tecfast" className={styles.wordmark}>
            TF<span className={styles.wordmarkFast}>V</span><span className={styles.wordmarkDot}>.</span>
          </Link>
          <div className={`${styles.navLinks} ${styles.navLinksHideMobile}`}>
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#studio">Studio</a>
            <a href="#contact">Contact</a>
          </div>
          <a href="#contact" className={styles.navCta}>
            Start a project <IconArrowRight className={styles.arrow} />
          </a>
        </nav>
      </div>

      {/* ---- Hero -------------------------------------------------- */}
      <header className={`${styles.container} ${styles.hero}`}>
        <Reveal>
          <span className={styles.heroPill}>
            <span className={styles.heroPillDot} aria-hidden />
            TecFast Ventures
            <span className={styles.heroPillTag}>B2B + B2C</span>
          </span>
        </Reveal>
        <Reveal delay={60}>
          <h1 className={styles.heroTitle}>
            We build and ship the software other teams only <span className={styles.gradText}>prototype</span>.
          </h1>
        </Reveal>
        <Reveal delay={120}>
          <p className={styles.heroSub}>
            TecFast Ventures is a software studio and venture builder. We take
            AI-native products from idea to launch, build for clients, and stay on
            to grow them. Engineering, agents, and the systems around them.
          </p>
        </Reveal>
        <Reveal delay={180}>
          <div className={styles.heroCtas}>
            <a href="#contact" className={styles.btnPrimary}>
              Start a project <IconArrowRight className={styles.arrow} />
            </a>
            <a href="#work" className={styles.btnGhost}>
              See what we build
            </a>
          </div>
        </Reveal>
      </header>

      {/* ---- Capability marquee ------------------------------------ */}
      <div className={styles.marquee} aria-hidden>
        <div className={styles.marqueeTrack}>
          {[...STACK, ...STACK].map((s, i) => (
            <span key={i} className={styles.marqueeItem}><span>/</span>{s}</span>
          ))}
        </div>
      </div>

      {/* ---- Services ---------------------------------------------- */}
      <section id="services" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>What we do</span>
          <h2 className={styles.sectionTitle}>
            One studio for the whole build, not a hand-off chain.
          </h2>
          <p className={styles.sectionLede}>
            Strategy, design, engineering, and the AI layer under one roof. You
            work with the people who actually ship it.
          </p>
        </Reveal>
        <div className={`${styles.grid} ${styles.grid3}`}>
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 3) * 80}>
                <SpotlightCard className={styles.card}>
                  <span className={styles.cardIcon}><Icon /></span>
                  <h3 className={styles.cardTitle}>{s.title}</h3>
                  <p className={styles.cardBody}>{s.body}</p>
                  <div className={styles.cardTags}>
                    {s.tags.map((t) => <span key={t} className={styles.tag}>{t}</span>)}
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---- Work / ventures --------------------------------------- */}
      <section id="work" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>Selected work</span>
          <h2 className={styles.sectionTitle}>What we are building.</h2>
          <p className={styles.sectionLede}>
            Products and ventures from the studio. The ones ready to show
            publicly live here.
          </p>
        </Reveal>

        {WORK.length > 0 ? (
          <div className={`${styles.grid} ${styles.grid3}`}>
            {WORK.map((w, i) => (
              <Reveal key={w.name} delay={(i % 3) * 80}>
                <SpotlightCard className={`${styles.card} ${styles.workCard}`}>
                  <div className={styles.workThumb}>
                    <span className={styles.workThumbMark}>{w.mark}</span>
                  </div>
                  <div className={styles.workBody}>
                    <div className={styles.workKicker}>
                      <span className={`${styles.workStatus} ${w.status === 'building' ? styles.soon : ''}`}>
                        {w.status === 'live' ? 'Live' : 'In build'}
                      </span>
                      <span className={styles.workCat}>{w.category}</span>
                    </div>
                    <h3 className={styles.cardTitle}>{w.name}</h3>
                    <p className={styles.cardBody}>{w.blurb}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        ) : (
          <>
            {/* Ghost tiles while the real venture list is pending. */}
            <div className={`${styles.grid} ${styles.grid3}`} aria-hidden>
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${styles.card} ${styles.workCard}`}>
                  <div className={styles.workThumb}>
                    <span className={styles.workThumbMark} style={{ opacity: 0.25 }}>TF</span>
                  </div>
                  <div className={styles.workBody}>
                    <div className={styles.workKicker}>
                      <span className={`${styles.workStatus} ${styles.soon}`}>In build</span>
                      <span className={styles.workCat}>Venture</span>
                    </div>
                    <h3 className={styles.cardTitle} style={{ opacity: 0.4 }}>Coming soon</h3>
                    <p className={styles.cardBody} style={{ opacity: 0.4 }}>
                      A TecFast Ventures build, in the studio now.
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.placeholderNote}>
              <IconCube />
              <span>
                <strong>Placeholder.</strong> The real portfolio drops in here
                the moment you send the venture list. Each tile is ready for a
                name, category, status (live / in build), one line, and a link.
              </span>
            </div>
          </>
        )}
      </section>

      {/* ---- Process ----------------------------------------------- */}
      <section className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>How we work</span>
          <h2 className={styles.sectionTitle}>Fast, but never a black box.</h2>
        </Reveal>
        <div className={styles.steps}>
          {PROCESS.map((p) => (
            <Reveal key={p.title} className={styles.step}>
              <span className={styles.stepNum} />
              <div>
                <h3 className={styles.stepTitle}>{p.title}</h3>
                <p className={styles.stepBody}>{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Studio / founders ------------------------------------- */}
      <section id="studio" className={`${styles.container} ${styles.section}`}>
        <Reveal className={styles.sectionHead}>
          <span className={styles.eyebrow}>The studio</span>
          <h2 className={styles.sectionTitle}>Two founders, one bar for the work.</h2>
          <p className={styles.sectionLede}>
            TecFast Ventures is small on purpose. You get the people who build it, not an
            account manager between you and the engineers.
          </p>
        </Reveal>
        <div className={`${styles.grid} ${styles.grid2}`}>
          {FOUNDERS.map((f, i) => (
            <Reveal key={f.name} delay={i * 90}>
              <div className={styles.founderCard}>
                <span className={styles.founderAvatar}>{f.initials}</span>
                <div>
                  <div className={styles.founderName}>{f.name}</div>
                  <div className={styles.founderRole}>{f.role}</div>
                  <p className={styles.founderBio}>{f.bio}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---- Content / podcast ------------------------------------- */}
      <section className={`${styles.container} ${styles.section}`}>
        <Reveal>
          <div className={styles.contentBand}>
            <div>
              <span className={styles.eyebrow}>Content</span>
              <h2 className={styles.sectionTitle} style={{ fontSize: 'clamp(26px, 3.4vw, 38px)' }}>
                The TFV podcast.
              </h2>
              <p className={styles.sectionLede}>
                Conversations on building with AI, where agents are actually
                going, and what it takes to ship. The distribution arm of the
                studio. [Placeholder: add the launch date and links.]
              </p>
              <div className={styles.heroCtas} style={{ justifyContent: 'flex-start', marginTop: 28 }}>
                <a href="#contact" className={styles.btnGhost}>Get notified</a>
              </div>
            </div>
            <div className={styles.waveform} aria-hidden>
              {Array.from({ length: 44 }).map((_, i) => (
                <span
                  key={i}
                  className={styles.wavebar}
                  style={{
                    animationDelay: `${(i % 11) * 90}ms`,
                    animationDuration: `${1100 + (i % 7) * 120}ms`,
                  }}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Contact CTA ------------------------------------------- */}
      <section id="contact" className={`${styles.container} ${styles.section}`}>
        <Reveal>
          <div className={styles.ctaBand}>
            <span className={styles.eyebrow} style={{ justifyContent: 'center' }}>Start a project</span>
            <h2 className={styles.ctaTitle}>
              Have something to <span className={styles.gradText}>build</span>?
            </h2>
            <p className={styles.ctaSub}>
              Tell us what you are trying to ship. We will come back with how we
              would approach it and what it takes.
            </p>
            <div className={styles.heroCtas} style={{ justifyContent: 'center' }}>
              {/* Placeholder address: .example never resolves. Swap for the
                  real TecFast inbox / booking link. */}
              <a href="mailto:hello@tecfast.example" className={styles.btnPrimary}>
                hello@tecfast.example <IconArrowRight className={styles.arrow} />
              </a>
              <a href="#work" className={styles.btnGhost}>See the work first</a>
            </div>
            <div className={styles.placeholderNote} style={{ maxWidth: 520, margin: '28px auto 0', textAlign: 'left' }}>
              <IconChat />
              <span>
                <strong>Placeholder contact.</strong> Send me the real TecFast
                email and a booking link (Calendly / Cal.com) and I will wire a
                proper contact form or inline booking in place of this.
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- Footer ------------------------------------------------ */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerInner}>
            <div className={styles.footerBrand}>
              <span className={styles.wordmark}>
                TF<span className={styles.wordmarkFast}>V</span><span className={styles.wordmarkDot}>.</span>
              </span>
              <p className={styles.footerTagline}>
                TecFast Ventures. A software studio and venture builder: we build
                products and ship them, for ourselves and for clients.
              </p>
            </div>
            <div className={styles.footerCols}>
              <div className={styles.footerCol}>
                <h4>Studio</h4>
                <a href="#services">Services</a>
                <a href="#work">Work</a>
                <a href="#studio">Founders</a>
                <a href="#contact">Contact</a>
              </div>
              <div className={styles.footerCol}>
                <h4>Connect</h4>
                <a href="mailto:hello@tecfast.example">Email</a>
                <a href="#contact">Start a project</a>
                <Link href="/">husayn gokal.</Link>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <span>&copy; {new Date().getFullYear()} TecFast Ventures. All rights reserved.</span>
            <Link href="/" className={styles.backToPersonal}>
              &larr; back to husayn gokal.
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
