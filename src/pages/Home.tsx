import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { contrast, luminance, mix, simulate } from '../lib/color';
import { PRESETS, Settings, useSettings } from '../settings';

interface Tool {
  to?: string;
  title: string;
  text: string;
  color: string;
  icon: ReactNode;
}

const TOOLS: Tool[] = [
  {
    to: '/colors',
    title: 'Colors',
    text: 'Check contrast, get fixes and generate shade scales.',
    color: '#1d4ed8',
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M12 4v16" />
      </>
    ),
  },
  {
    to: '/typography',
    title: 'Typography',
    text: 'Tune font, size, line height, letter spacing and line width.',
    color: '#0f766e',
    icon: <path d="M4 19l5-14 5 14M6 14h6M16 19l3-8 2 8" />,
  },
  {
    to: '/color-blindness',
    title: 'Color blindness',
    text: 'See your palette the way other people see it.',
    color: '#7e22ce',
    icon: (
      <>
        <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
  },
  {
    title: 'Motion',
    text: 'Preview reduced motion and avoid flashing content.',
    color: '#9a3412',
    icon: <path d="M4 12h12M12 7l5 5-5 5M20 5v14" />,
  },
  {
    title: 'Keyboard and focus',
    text: 'Design focus rings and test tab order.',
    color: '#155e75',
    icon: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8" />
      </>
    ),
  },
  {
    title: 'Touch targets',
    text: 'Check button size and spacing on small screens.',
    color: '#9d174d',
    icon: (
      <>
        <rect x="7" y="2" width="10" height="20" rx="2" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
  },
];

const PALETTE = ['#d93025', '#188038', '#1a73e8', '#e37400', '#7b1fa2'];
const SAMPLE = contrast('#1a2030', '#eef3f8');

function Thumb({ title, c }: { title: string; c: string }) {
  switch (title) {
    case 'Colors':
      return (
        <>
          <span className="b" style={{ background: 'var(--fg)' }} />
          <span className="b" style={{ border: '2px solid var(--fg)' }} />
          <span className="chp" style={{ color: c }}>
            {SAMPLE.toFixed(1)}:1
          </span>
        </>
      );
    case 'Typography':
      return (
        <>
          <span className="aa2" style={{ color: c }}>
            Aa
          </span>
          <span className="lines">
            <i style={{ width: 90 }} />
            <i style={{ width: 70 }} />
            <i style={{ width: 80 }} />
          </span>
        </>
      );
    case 'Color blindness':
      return (
        <>
          {PALETTE.map((p) => (
            <span key={p} className="dot" style={{ background: p }} />
          ))}
        </>
      );
    case 'Motion':
      return (
        <>
          {[0.2, 0.5, 1].map((o) => (
            <span key={o} className="b" style={{ background: c, opacity: o }} />
          ))}
        </>
      );
    case 'Keyboard and focus':
      return (
        <>
          <span className="key">Tab</span>
          <span className="key" style={{ outline: `3px solid ${c}`, outlineOffset: 3 }}>
            Enter
          </span>
        </>
      );
    default:
      return (
        <span className="tgt" style={{ borderColor: c }}>
          <i style={{ background: c }} />
        </span>
      );
  }
}

const matches = (a: Settings, b: Settings) =>
  (Object.keys(b) as (keyof Settings)[]).every((k) => a[k] === b[k]);

export default function Home() {
  const { settings: s, update } = useSettings();
  const dark = luminance(s.bg) < 0.3;
  const tone = (c: string) => (dark ? mix(c, '#ffffff', 0.55) : c); // lighten accents on dark backgrounds
  const scroll = () =>
    document.getElementById('tools')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });

  return (
    <>
      <section className="hero2">
        <div>
          <h1>
            Make what you build <span className="hl">easier to read</span> and use
          </h1>
          <p className="lead2">
            Free tools to check your colors, tune your text and catch accessibility problems that
            are easy to miss.
          </p>
          <div className="row wrap">
            <Link className="btn big" to="/colors">
              Check a color pair
            </Link>
            <button className="btn big outline" onClick={scroll}>
              Explore all tools
            </button>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <svg className="bigmark" viewBox="0 0 48 48" width="330" height="330">
            <circle cx="24" cy="24" r="17.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M24 6.5A17.5 17.5 0 0 0 24 41.5Z" fill="currentColor" />
          </svg>
          <div className="fc" style={{ right: 0, top: 6 }}>
            <small>Contrast</small>
            <b>{SAMPLE.toFixed(1)}:1</b>
            <span className="pill ok">AA pass</span>
            <span className="pill ok">AAA pass</span>
          </div>
          <div className="fc" style={{ left: 0, bottom: 6 }}>
            <small>Normal vision</small>
            <div className="sr">
              {PALETTE.map((p) => (
                <i key={p} style={{ background: p }} />
              ))}
            </div>
            <small style={{ marginTop: 10 }}>Deuteranopia</small>
            <div className="sr">
              {PALETTE.map((p) => (
                <i key={p} style={{ background: simulate(p, 'deuteranopia') }} />
              ))}
            </div>
          </div>
          <div className="aatile">Aa</div>
        </div>
      </section>

      <section className="sec" id="tools">
        <h2>Pick a tool</h2>
        <p className="lead">
          Each one checks a different part of readability. Three are ready now.
        </p>
        <div className="tgrid">
          {TOOLS.map((t) => {
            const c = tone(t.color);
            const inner = (
              <>
                <div className="th" style={{ background: mix(c, s.bg, 0.88) }}>
                  <Thumb title={t.title} c={c} />
                </div>
                <div className="cbody">
                  <span className="ic" style={{ color: c, background: mix(c, s.bg, 0.85) }}>
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {t.icon}
                    </svg>
                  </span>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  {t.to ? (
                    <span className="go" style={{ color: c }}>
                      Open tool →
                    </span>
                  ) : (
                    <span className="soon2">Coming soon</span>
                  )}
                </div>
              </>
            );
            return t.to ? (
              <Link key={t.title} to={t.to} className="tc">
                {inner}
              </Link>
            ) : (
              <div key={t.title} className="tc idle">
                {inner}
              </div>
            );
          })}
        </div>
      </section>

      <section className="sec setgrid">
        <div>
          <h2>Make the whole site fit you</h2>
          <p className="lead">
            Reading settings change the font, size, spacing and colors everywhere, and are
            remembered next time. Try one:
          </p>
          <div className="row wrap">
            {Object.entries(PRESETS).map(([key, p]) => (
              <button
                key={key}
                className="chip2"
                aria-pressed={matches(s, p.settings)}
                onClick={() => update(p.settings)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div
          className="sample"
          style={{
            background: '#ffffff',
            color: '#1a2030',
            font: '16px/1.5 system-ui, sans-serif',
          }}
        >
          <small style={{ color: '#45506a' }}>Default</small>
          Small changes to font, size and spacing can make a page much more comfortable to read.
        </div>
        <div
          className="sample"
          style={{
            background: '#eef3f8',
            color: '#1d2733',
            font: "18px/1.6 'Lexend', sans-serif",
            letterSpacing: '0.03em',
          }}
        >
          <small
            style={{
              color: '#45506a',
              fontFamily: 'system-ui, sans-serif',
              letterSpacing: '0.08em',
            }}
          >
            Dyslexia-friendly
          </small>
          Small changes to font, size and spacing can make a page much more comfortable to read.
        </div>
      </section>
    </>
  );
}
