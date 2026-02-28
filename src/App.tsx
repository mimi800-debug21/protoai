import { useState, useEffect, useRef, type ReactNode } from 'react';
import {
  Diamond,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Banknote,
  Clock,
  Check,
  X,
  Shield,
  Lock,
  FileText,
  Plus,
  Minus,
} from 'lucide-react';
import Survey from './Survey';

/* ── Tally Link ── */
const TALLY_URL = 'https://tally.so/r/EkPDb4';

/* ── Colors ── */
const C = {
  bg: '#09090B',
  surface: '#18181B',
  border: '#27272A',
  text: '#FAFAFA',
  textSec: '#A1A1AA',
  textMuted: '#71717A',
  accent: '#3B82F6',
  accentHover: '#2563EB',
  success: '#22C55E',
  danger: '#EF4444',
};

/* ── Scroll-animated wrapper ── */
function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.unobserve(e.target);
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(32px)',
        transition: `opacity 0.7s ease-out ${delay}ms, transform 0.7s ease-out ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   1. NAVBAR
   ═══════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [btnHover, setBtnHover] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        maxWidth: 1280,
        marginLeft: 'auto',
        marginRight: 'auto',
        background: scrolled ? 'rgba(9,9,11,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? `1px solid ${C.border}` : '1px solid transparent',
        transition: 'all 0.35s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Diamond size={18} color={C.accent} fill={C.accent} />
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '-0.01em',
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          GoBDone
        </span>
      </div>
      <a
        href={TALLY_URL}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setBtnHover(true)}
        onMouseLeave={() => setBtnHover(false)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '8px 18px',
          fontSize: 14,
          fontWeight: 500,
          color: btnHover ? '#fff' : C.textSec,
          background: btnHover ? C.surface : 'transparent',
          border: `1px solid ${C.border}`,
          borderRadius: 8,
          textDecoration: 'none',
          transition: 'all 0.2s ease',
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        Warteliste <ArrowRight size={15} />
      </a>
    </nav>
  );
}

/* Navbar needs full-width background but centered content */
function NavbarWrapper() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(9,9,11,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? `1px solid ${C.border}` : '1px solid transparent',
        transition: 'all 0.35s ease',
      }}
    >
      <Navbar />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   2. HERO
   ═══════════════════════════════════════════════════════ */
function Hero() {
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 64,
        overflow: 'hidden',
        backgroundImage:
          'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 900,
          height: 550,
          background:
            'radial-gradient(ellipse at center, rgba(59,130,246,0.09) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <FadeIn>
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            padding: '0 24px',
            maxWidth: 860,
            margin: '0 auto',
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              marginBottom: 40,
              borderRadius: 9999,
              border: `1px solid ${C.border}`,
              background: 'rgba(24,24,27,0.8)',
              backdropFilter: 'blur(8px)',
              boxShadow: '0 0 40px rgba(59,130,246,0.06)',
            }}
          >
            <Sparkles size={15} color={C.accent} />
            <span
              style={{
                fontSize: 14,
                color: C.textSec,
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              Jetzt in der Beta
            </span>
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: 'clamp(34px, 6vw, 64px)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#fff',
              marginBottom: 24,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Verfahrensdokumentation
            <br />
            nach{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              GoBD
            </span>
            .
          </h1>

          {/* Subheadline */}
          <p
            style={{
              fontSize: 'clamp(18px, 2.5vw, 24px)',
              fontWeight: 500,
              color: C.textSec,
              marginBottom: 28,
              maxWidth: 600,
              marginLeft: 'auto',
              marginRight: 'auto',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            In 15 Minuten. Nicht in 15 Stunden.
          </p>

          {/* Body */}
          <p
            style={{
              fontSize: 16,
              color: C.textSec,
              lineHeight: 1.7,
              maxWidth: 520,
              margin: '0 auto 44px',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Beantworten Sie einen geführten Fragebogen. Unsere KI erstellt Ihre vollständige
            Verfahrensdokumentation als professionelles PDF.{' '}
            <span style={{ color: '#fff', fontWeight: 600 }}>
              Für €399 statt €5.000 beim Berater.
            </span>
          </p>

          {/* CTA */}
          <a
            href={TALLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '14px 36px',
              background: ctaHover ? C.accentHover : C.accent,
              color: '#fff',
              fontSize: 16,
              fontWeight: 600,
              borderRadius: 10,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: ctaHover
                ? '0 0 40px rgba(59,130,246,0.35)'
                : '0 0 20px rgba(59,130,246,0.15)',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Auf die Warteliste <ArrowRight size={17} />
          </a>

          <p
            style={{
              marginTop: 18,
              fontSize: 14,
              color: C.textMuted,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Kostenlos. Keine Kreditkarte nötig.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   3. SOCIAL PROOF
   ═══════════════════════════════════════════════════════ */
function SocialProof() {
  return (
    <FadeIn>
      <div
        style={{
          borderTop: `1px solid ${C.border}`,
          borderBottom: `1px solid ${C.border}`,
          padding: '22px 24px',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: C.textMuted,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          Bereits{' '}
          <span
            style={{
              color: '#fff',
              fontWeight: 700,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            47
          </span>{' '}
          Unternehmen auf der Warteliste
        </p>
      </div>
    </FadeIn>
  );
}

/* ═══════════════════════════════════════════════════════
   4. PROBLEM SECTION
   ═══════════════════════════════════════════════════════ */
function ProblemCard({
  icon,
  stat,
  desc,
}: {
  icon: ReactNode;
  stat: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: C.surface,
        border: `1px solid ${hovered ? C.accent : C.border}`,
        borderRadius: 14,
        padding: '36px 28px',
        textAlign: 'center',
        transition: 'border-color 0.25s ease',
      }}
    >
      <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>{icon}</div>
      <p
        style={{
          fontSize: 'clamp(26px, 3vw, 32px)',
          fontWeight: 700,
          color: '#fff',
          marginBottom: 12,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {stat}
      </p>
      <p
        style={{
          fontSize: 14,
          color: C.textSec,
          lineHeight: 1.6,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

function ProblemSection() {
  const problems = [
    {
      icon: <AlertTriangle size={30} color="#F59E0B" />,
      stat: '80–90 %',
      desc: 'der KMU haben keine Verfahrensdokumentation',
    },
    {
      icon: <Banknote size={30} color="#F59E0B" />,
      stat: '€2.000+',
      desc: 'kostet es beim Steuerberater',
    },
    {
      icon: <Clock size={30} color="#F59E0B" />,
      stat: '20–40 h',
      desc: 'dauert es, wenn Sie es selbst versuchen',
    },
  ];

  return (
    <section style={{ padding: 'clamp(64px,10vw,128px) 24px' }} id="problem">
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Das Problem
          </p>
        </FadeIn>

        <FadeIn delay={100}>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 12,
              maxWidth: 700,
              marginLeft: 'auto',
              marginRight: 'auto',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Jedes Unternehmen in Deutschland braucht eine Verfahrensdokumentation nach GoBD.
          </h2>
          <p
            style={{
              fontSize: 18,
              color: C.textSec,
              textAlign: 'center',
              marginBottom: 56,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Fast keines hat eine.
          </p>
        </FadeIn>

        <FadeIn delay={200}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
              marginBottom: 48,
            }}
          >
            {problems.map((p, i) => (
              <ProblemCard key={i} icon={p.icon} stat={p.stat} desc={p.desc} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={300}>
          <p
            style={{
              fontSize: 16,
              color: C.textSec,
              textAlign: 'center',
              maxWidth: 520,
              margin: '0 auto',
              lineHeight: 1.7,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Und wenn der Betriebsprüfer kommt und Sie keine haben?{' '}
            <span style={{ color: '#fff', fontWeight: 700 }}>Hinzuschätzungen.</span> Das wird
            teuer.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   5. SOLUTION SECTION
   ═══════════════════════════════════════════════════════ */
function SolutionSection() {
  const steps = [
    {
      num: '01',
      title: 'Fragebogen beantworten',
      desc: '15 Minuten. Geführte Fragen zu Ihrer Buchhaltung, Software und Ihren Prozessen. Kein Vorwissen nötig.',
    },
    {
      num: '02',
      title: 'KI generiert Ihr Dokument',
      desc: 'Unsere KI erstellt eine vollständige Verfahrensdokumentation mit allen GoBD-relevanten Kapiteln. Professioneller Fließtext, keine Stichpunkte.',
    },
    {
      num: '03',
      title: 'PDF herunterladen',
      desc: 'Professionell formatiert. Mit Deckblatt, Inhaltsverzeichnis und Versionierung. Drucken, abheften, fertig.',
    },
  ];

  return (
    <section
      style={{
        padding: 'clamp(64px,10vw,128px) 24px',
        borderTop: `1px solid ${C.border}`,
      }}
      id="funktion"
    >
      <div style={{ maxWidth: 660, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            So funktioniert's
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 8,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Von der ersten Frage zum fertigen Dokument
          </h2>
          <p
            style={{
              fontSize: 18,
              color: C.textSec,
              textAlign: 'center',
              marginBottom: 64,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            In drei einfachen Schritten.
          </p>
        </FadeIn>

        <div style={{ position: 'relative' }}>
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 150}>
              <div style={{ display: 'flex', gap: 24 }}>
                {/* Timeline left column */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      border: `2px solid ${C.border}`,
                      background: C.surface,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        fontSize: 18,
                        fontWeight: 700,
                        fontFamily: "'JetBrains Mono', monospace",
                        background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {s.num}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div
                      style={{
                        width: 1,
                        flexGrow: 1,
                        minHeight: 40,
                        background: C.border,
                      }}
                    />
                  )}
                </div>

                {/* Content */}
                <div style={{ paddingBottom: i < steps.length - 1 ? 48 : 0, paddingTop: 4 }}>
                  <h3
                    style={{
                      fontSize: 'clamp(18px, 2.5vw, 22px)',
                      fontWeight: 700,
                      color: '#fff',
                      marginBottom: 10,
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 16,
                      color: C.textSec,
                      lineHeight: 1.7,
                      maxWidth: 460,
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    {s.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   6. PREVIEW SECTION
   ═══════════════════════════════════════════════════════ */
function PreviewSection() {
  const features = [
    'Alle vier GoBD-Pflichtkapitel',
    'Professioneller Fließtext',
    '10–20 Seiten, individuell generiert',
    'Deckblatt mit Versionierung',
    'Inhaltsverzeichnis',
    'Änderungshistorie',
    'Disclaimer und Prüfhinweis',
  ];

  const [mockupHover, setMockupHover] = useState(false);

  return (
    <section
      style={{
        padding: 'clamp(64px,10vw,128px) 24px',
        borderTop: `1px solid ${C.border}`,
      }}
      id="ergebnis"
    >
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Das Ergebnis
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 72,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Eine vollständige, prüfungstaugliche
            <br />
            Verfahrensdokumentation.
          </h2>
        </FadeIn>

        <FadeIn delay={150}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 64,
            }}
          >
            {/* PDF Mockup */}
            <div
              style={{ position: 'relative', flexShrink: 0 }}
              onMouseEnter={() => setMockupHover(true)}
              onMouseLeave={() => setMockupHover(false)}
            >
              {/* Glow behind */}
              <div
                style={{
                  position: 'absolute',
                  inset: -60,
                  background:
                    'radial-gradient(ellipse at center, rgba(59,130,246,0.07) 0%, transparent 70%)',
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
              {/* Back page shadow */}
              <div
                style={{
                  position: 'absolute',
                  top: 8,
                  left: 8,
                  width: '100%',
                  height: '100%',
                  background: '#E4E4E7',
                  borderRadius: 10,
                  border: `1px solid ${C.border}`,
                  transform: 'perspective(1000px) rotateY(-4deg) rotateX(1.5deg)',
                  zIndex: 1,
                }}
              />
              {/* Main PDF page */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  background: '#FAFAFA',
                  borderRadius: 10,
                  padding: 'clamp(28px, 4vw, 44px)',
                  width: 'clamp(280px, 35vw, 350px)',
                  boxShadow:
                    '0 25px 60px rgba(0,0,0,0.45), 0 0 100px rgba(59,130,246,0.05)',
                  transform: mockupHover
                    ? 'perspective(1000px) rotateY(0deg) rotateX(0deg)'
                    : 'perspective(1000px) rotateY(-5deg) rotateX(2deg)',
                  transition: 'transform 0.4s ease',
                }}
              >
                <div
                  style={{
                    width: 60,
                    height: 3,
                    background: C.accent,
                    marginBottom: 24,
                    borderRadius: 2,
                  }}
                />
                <p
                  style={{
                    color: '#09090B',
                    fontSize: 11,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    fontWeight: 600,
                    marginBottom: 4,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Verfahrensdokumentation
                </p>
                <p
                  style={{
                    color: '#09090B',
                    fontSize: 11,
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    fontWeight: 600,
                    marginBottom: 24,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  nach GoBD
                </p>
                <p
                  style={{
                    color: '#09090B',
                    fontSize: 14,
                    fontWeight: 600,
                    marginBottom: 8,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Müller Webdesign GmbH
                </p>
                <p
                  style={{
                    color: '#71717A',
                    fontSize: 12,
                    marginBottom: 3,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Erstellt am: 15.07.2025
                </p>
                <p
                  style={{
                    color: '#71717A',
                    fontSize: 12,
                    marginBottom: 24,
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Version: 1.0
                </p>
                <div style={{ borderTop: '1px solid #E4E4E7', paddingTop: 18 }}>
                  <p
                    style={{
                      color: '#09090B',
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 12,
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    Inhaltsverzeichnis
                  </p>
                  <div
                    style={{
                      color: '#71717A',
                      fontSize: 11,
                      lineHeight: 2,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    <p>1. Allgemeine Beschreibung ........... 3</p>
                    <p>2. Anwenderdokumentation ........... 5</p>
                    <p>3. Technische Systemdoku. ........... 8</p>
                    <p>4. Betriebsdokumentation ............. 11</p>
                  </div>
                </div>
                <div
                  style={{
                    borderTop: '1px solid #E4E4E7',
                    marginTop: 20,
                    paddingTop: 10,
                    textAlign: 'center',
                  }}
                >
                  <p
                    style={{
                      fontSize: 10,
                      color: '#A1A1AA',
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    Seite 1 von 14
                  </p>
                </div>
              </div>
            </div>

            {/* Feature list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {features.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      background: 'rgba(34,197,94,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Check size={14} color={C.success} strokeWidth={3} />
                  </div>
                  <span
                    style={{
                      fontSize: 16,
                      color: C.text,
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    {f}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   7. COMPARISON SECTION
   ═══════════════════════════════════════════════════════ */
function ComparisonSection() {
  const traditional = [
    '€2.000 – 8.000',
    '2–4 Wochen Wartezeit',
    'Terminabsprache nötig',
    'Word-Dokument',
    'Manuell aktualisieren',
    'Generische Vorlage',
  ];
  const gobdone = [
    '€399',
    '15 Minuten',
    'Sofort verfügbar',
    'Professionelles PDF',
    'Aktualisierung per Knopfdruck',
    'Individuell generiert',
  ];

  return (
    <section
      style={{
        padding: 'clamp(64px,10vw,128px) 24px',
        borderTop: `1px solid ${C.border}`,
      }}
      id="vergleich"
    >
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Der Vergleich
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 64,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Was Sie sparen
          </h2>
        </FadeIn>

        <FadeIn delay={150}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 24,
            }}
          >
            {/* GoBDone card — shown first on mobile */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.accent}`,
                borderRadius: 16,
                padding: '40px 32px 36px',
                position: 'relative',
                boxShadow: '0 0 60px rgba(59,130,246,0.08)',
                order: 1,
              }}
            >
              {/* Recommended badge */}
              <div
                style={{
                  position: 'absolute',
                  top: -14,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              >
                <span
                  style={{
                    padding: '6px 18px',
                    background: C.accent,
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 600,
                    borderRadius: 9999,
                    fontFamily: "'Inter', system-ui, sans-serif",
                    whiteSpace: 'nowrap',
                  }}
                >
                  Empfohlen
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 32,
                }}
              >
                <Diamond size={16} color={C.accent} fill={C.accent} />
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#fff',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  GoBDone
                </h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {gobdone.map((item, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                  >
                    <Check
                      size={18}
                      color={C.success}
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span
                      style={{
                        fontSize: 15,
                        color: C.text,
                        fontFamily: "'Inter', system-ui, sans-serif",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Traditional card */}
            <div
              style={{
                background: C.surface,
                border: `1px solid ${C.border}`,
                borderRadius: 16,
                padding: '40px 32px 36px',
                order: 2,
              }}
            >
              <h3
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: C.textSec,
                  marginBottom: 32,
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
              >
                Traditionell
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {traditional.map((item, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}
                  >
                    <X
                      size={18}
                      color={C.danger}
                      style={{ flexShrink: 0, marginTop: 2 }}
                    />
                    <span
                      style={{
                        fontSize: 15,
                        color: C.textSec,
                        fontFamily: "'Inter', system-ui, sans-serif",
                      }}
                    >
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   8. TRUST SECTION
   ═══════════════════════════════════════════════════════ */
function TrustCard({
  icon,
  title,
  desc,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `1px solid ${hovered ? C.accent : C.border}`,
        borderRadius: 14,
        padding: '32px 28px',
        transition: 'border-color 0.25s ease',
      }}
    >
      <div style={{ marginBottom: 18 }}>{icon}</div>
      <h3
        style={{
          fontSize: 17,
          fontWeight: 700,
          color: '#fff',
          marginBottom: 10,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: 14,
          color: C.textSec,
          lineHeight: 1.7,
          fontFamily: "'Inter', system-ui, sans-serif",
        }}
      >
        {desc}
      </p>
    </div>
  );
}

function TrustSection() {
  const items = [
    {
      icon: <Shield size={30} color={C.accent} />,
      title: 'Europäische KI-Infrastruktur',
      desc: 'Unsere KI läuft bei nscale in Europa. Mit EU-Angemessenheitsbeschluss. Ihre Daten bleiben in Europa.',
    },
    {
      icon: <Lock size={30} color={C.accent} />,
      title: 'Keine personenbezogenen Daten',
      desc: 'Es werden nur Ihre Prozesse beschrieben — keine Namen, keine Kundendaten, keine sensiblen Informationen.',
    },
    {
      icon: <FileText size={30} color={C.accent} />,
      title: 'Keine Steuerberatung',
      desc: 'GoBDone ist ein Dokumentationswerkzeug, keine Beratung. Wir empfehlen, das Ergebnis von Ihrem Steuerberater prüfen zu lassen.',
    },
  ];

  return (
    <section
      style={{
        padding: 'clamp(64px,10vw,128px) 24px',
        borderTop: `1px solid ${C.border}`,
      }}
      id="sicherheit"
    >
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Sicher und transparent
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 64,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Ihr Vertrauen ist uns wichtig
          </h2>
        </FadeIn>

        <FadeIn delay={150}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {items.map((item, i) => (
              <TrustCard key={i} icon={item.icon} title={item.title} desc={item.desc} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   9. FAQ SECTION
   ═══════════════════════════════════════════════════════ */
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    }
  }, [a]);

  return (
    <div
      style={{
        border: `1px solid ${open ? C.accent : C.border}`,
        borderRadius: 14,
        transition: 'border-color 0.25s ease',
        overflow: 'hidden',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 24px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          outline: 'none',
        }}
      >
        <span
          style={{
            fontSize: 16,
            fontWeight: 500,
            color: '#fff',
            paddingRight: 16,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {q}
        </span>
        {open ? (
          <Minus size={20} color={C.accent} style={{ flexShrink: 0 }} />
        ) : (
          <Plus size={20} color={C.textSec} style={{ flexShrink: 0 }} />
        )}
      </button>
      <div
        ref={contentRef}
        style={{
          maxHeight: open ? height : 0,
          overflow: 'hidden',
          transition: 'max-height 0.35s ease',
        }}
      >
        <p
          style={{
            padding: '0 24px 22px',
            fontSize: 15,
            color: C.textSec,
            lineHeight: 1.7,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          {a}
        </p>
      </div>
    </div>
  );
}

function FAQSection() {
  const faqs = [
    {
      q: 'Was ist eine Verfahrensdokumentation?',
      a: 'Eine Verfahrensdokumentation beschreibt, wie Ihr Unternehmen seine buchhalterischen Prozesse organisiert — von der Belegerfassung über die Verbuchung bis zur Archivierung. Nach den GoBD ist jedes buchführungspflichtige Unternehmen in Deutschland verpflichtet, diese Dokumentation vorzuhalten.',
    },
    {
      q: 'Brauche ich das wirklich?',
      a: 'Ja. Wenn der Betriebsprüfer Ihre Verfahrensdokumentation anfordert und Sie keine haben, kann das zu Hinzuschätzungen führen — der Prüfer schätzt Ihre Einnahmen nach oben. Das wird schnell teurer als die Dokumentation selbst.',
    },
    {
      q: 'Ist das Steuerberatung?',
      a: 'Nein. GoBDone ist ein Dokumentationswerkzeug. Es beschreibt Ihre bestehenden Prozesse, gibt aber keine steuerlichen Empfehlungen. Wir empfehlen, das fertige Dokument von Ihrem Steuerberater prüfen zu lassen.',
    },
    {
      q: 'Wo laufen die Server?',
      a: 'Unsere KI-Infrastruktur läuft bei nscale in Europa. Es gelten europäische Datenschutzstandards. Es werden ausschließlich Unternehmensprozesse verarbeitet — keine personenbezogenen Daten.',
    },
    {
      q: 'Ersetzt GoBDone meinen Steuerberater?',
      a: 'Nein — und das soll es auch nicht. GoBDone nimmt Ihnen (und Ihrem Steuerberater) die zeitaufwendige Erstellung ab. Ihr Steuerberater kann das Ergebnis prüfen und freigeben. Viele Steuerberater begrüßen das.',
    },
    {
      q: 'Was passiert mit meinen Daten?',
      a: 'Ihre Eingaben werden ausschließlich zur Generierung Ihrer Dokumentation verwendet. Kein Training von KI-Modellen mit Ihren Daten. Sie können die Löschung jederzeit anfordern.',
    },
  ];

  return (
    <section
      style={{
        padding: 'clamp(64px,10vw,128px) 24px',
        borderTop: `1px solid ${C.border}`,
      }}
      id="faq"
    >
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <FadeIn>
          <p
            style={{
              fontSize: 14,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: C.accent,
              textAlign: 'center',
              marginBottom: 16,
              fontWeight: 600,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            FAQ
          </p>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              textAlign: 'center',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 52,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Häufige Fragen
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   10. FINAL CTA
   ═══════════════════════════════════════════════════════ */
function FinalCTA() {
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <section
      id="warteliste"
      style={{
        position: 'relative',
        padding: 'clamp(80px, 12vw, 160px) 24px',
        borderTop: `1px solid ${C.border}`,
        overflow: 'hidden',
      }}
    >
      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, rgba(59,130,246,0.1) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <FadeIn>
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 640,
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 40px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              marginBottom: 20,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Ihre Verfahrensdokumentation
            <br />
            wartet auf Sie.
          </h2>
          <p
            style={{
              fontSize: 16,
              color: C.textSec,
              marginBottom: 44,
              maxWidth: 440,
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: 1.7,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Tragen Sie sich auf die Warteliste ein und gehören Sie zu den Ersten.
          </p>
          <a
            href={TALLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setCtaHover(true)}
            onMouseLeave={() => setCtaHover(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '16px 44px',
              background: ctaHover ? C.accentHover : C.accent,
              color: '#fff',
              fontSize: 18,
              fontWeight: 600,
              borderRadius: 12,
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: ctaHover
                ? '0 0 50px rgba(59,130,246,0.4)'
                : '0 0 24px rgba(59,130,246,0.18)',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Auf die Warteliste <ArrowRight size={19} />
          </a>
          <p
            style={{
              marginTop: 20,
              fontSize: 14,
              color: C.textMuted,
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Kostenlos. Unverbindlich.
          </p>
        </div>
      </FadeIn>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   11. FOOTER
   ═══════════════════════════════════════════════════════ */
function AppFooter() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  return (
    <footer
      style={{
        borderTop: `1px solid ${C.border}`,
        padding: '48px 24px',
      }}
    >
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginBottom: 16,
          }}
        >
          <Diamond size={16} color={C.accent} fill={C.accent} />
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: '#fff',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            GoBDone
          </span>
        </div>
        <p
          style={{
            fontSize: 14,
            color: C.textMuted,
            marginBottom: 28,
            maxWidth: 340,
            lineHeight: 1.6,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          Verfahrensdokumentation nach GoBD, einfach und schnell.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            marginBottom: 36,
          }}
        >
          {['Impressum', 'Datenschutz', 'Kontakt'].map((label) => (
            <a
              key={label}
              href="#"
              onMouseEnter={() => setHoveredLink(label)}
              onMouseLeave={() => setHoveredLink(null)}
              style={{
                fontSize: 14,
                color: hoveredLink === label ? '#fff' : C.textSec,
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <p
          style={{
            fontSize: 14,
            color: C.textMuted,
            fontFamily: "'Inter', system-ui, sans-serif",
          }}
        >
          © 2025 GoBDone. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════
   LANDING PAGE
   ═══════════════════════════════════════════════════════ */
function LandingPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: C.bg,
        color: C.text,
        fontFamily: "'Inter', system-ui, sans-serif",
        overflowX: 'hidden',
      }}
    >
      <NavbarWrapper />
      <Hero />
      <SocialProof />
      <ProblemSection />
      <SolutionSection />
      <PreviewSection />
      <ComparisonSection />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
      <AppFooter />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ROUTER
   ═══════════════════════════════════════════════════════ */
export default function App() {
  const [path, setPath] = useState(window.location.pathname + window.location.hash);

  useEffect(() => {
    const onNav = () => setPath(window.location.pathname + window.location.hash);
    window.addEventListener('popstate', onNav);
    window.addEventListener('hashchange', onNav);
    return () => {
      window.removeEventListener('popstate', onNav);
      window.removeEventListener('hashchange', onNav);
    };
  }, []);

  // Check for survey route — supports both /u/fagtd and #/u/fagtd
  const isSurvey =
    path.includes('/u/fagtd') ||
    window.location.pathname === '/u/fagtd' ||
    window.location.hash === '#/u/fagtd';

  if (isSurvey) {
    return <Survey />;
  }

  return <LandingPage />;
}
