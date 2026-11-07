import { useState } from 'react';
import Range from '../components/Range';
import { contrast } from '../lib/color';
import { FONTS, FontKey, PRESETS, useSettings } from '../settings';

const PAIRS: [string, string][] = [
  ['#ffffff', '#1a2030'],
  ['#f1f2f4', '#1a2030'],
  ['#eef3f8', '#1d2733'],
  ['#e6f0e8', '#1a2a1f'],
  ['#000000', '#ffffff'],
];

export default function Typography() {
  const { settings: s, update } = useSettings();
  const [copied, setCopied] = useState(false);
  const ratio = contrast(s.fg, s.bg);

  const css = `body {
  font-family: ${FONTS[s.font].css};
  font-size: ${s.size / 16}rem;
  line-height: ${s.lineHeight};
  letter-spacing: ${s.letterSpacing}em;
  max-width: ${s.width}ch;
  color: ${s.fg};
  background: ${s.bg};
}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const checks: [boolean, string][] = [
    [s.size >= 16, 'Font size is 16 px or larger'],
    [s.lineHeight >= 1.5, 'Line height is at least 1.5'],
    [s.width <= 80, 'Line width is 80 characters or fewer'],
    [ratio >= 4.5, `Text contrast is ${ratio.toFixed(1)}:1 (needs 4.5:1)`],
  ];

  return (
    <>
      <h1>Readability lab</h1>
      <p className="lead">
        The full lab: fine-tune your text, check it against readability guidelines and copy the CSS.
        Changes apply to the whole site and are saved in this browser. For quick changes on any
        page, use Reading settings in the top bar.
      </p>
      <div className="grid3">
        <section className="card">
          <h2>Preset</h2>
          <div className="row wrap">
            {Object.entries(PRESETS).map(([key, p]) => (
              <button key={key} className="btn ghost" onClick={() => update(p.settings)}>
                {p.label}
              </button>
            ))}
          </div>
          <h3>Font</h3>
          {(Object.keys(FONTS) as FontKey[]).map((k) => (
            <label key={k} className="opt" style={{ fontFamily: FONTS[k].css }}>
              <input
                type="radio"
                name="font"
                checked={s.font === k}
                onChange={() => update({ font: k })}
              />
              {FONTS[k].label}
            </label>
          ))}
          <h3>Spacing and size</h3>
          <Range
            label="Font size"
            value={s.size}
            min={14}
            max={28}
            step={1}
            unit=" px"
            onChange={(v) => update({ size: v })}
          />
          <Range
            label="Line height"
            value={s.lineHeight}
            min={1.2}
            max={2.2}
            step={0.1}
            unit=""
            onChange={(v) => update({ lineHeight: Number(v.toFixed(1)) })}
          />
          <Range
            label="Letter spacing"
            value={s.letterSpacing}
            min={0}
            max={0.2}
            step={0.01}
            unit=" em"
            onChange={(v) => update({ letterSpacing: Number(v.toFixed(2)) })}
          />
          <Range
            label="Line width"
            value={s.width}
            min={40}
            max={90}
            step={5}
            unit=" ch"
            onChange={(v) => update({ width: v })}
          />
          <h3>Background and text</h3>
          <div className="row wrap">
            {PAIRS.map(([bg, fg]) => (
              <button
                key={bg}
                className="pair"
                style={{ background: bg, color: fg }}
                aria-pressed={s.bg === bg && s.fg === fg}
                aria-label={`Background ${bg}, text ${fg}`}
                onClick={() => update({ bg, fg })}
              >
                Aa
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2>Preview</h2>
          <article style={{ maxWidth: 'var(--maxw)' }}>
            <h3
              style={{
                textTransform: 'none',
                letterSpacing: 'inherit',
                color: 'inherit',
                fontSize: '1.4em',
                margin: '0 0 12px',
              }}
            >
              Reading should feel easy
            </h3>
            <p>
              Small changes to font, size and spacing can make a page much more comfortable to read.
              Try the controls and watch this text change as you go.
            </p>
            <p>
              Everyone reads differently, so the best settings are the ones that work for you. The
              quick brown fox jumps over the lazy dog.
            </p>
          </article>
        </section>

        <section>
          <div className="card">
            <h2>Checks</h2>
            {checks.map(([ok, text]) => (
              <p key={text} className="check">
                <span className={`badge ${ok ? 'ok' : 'no'}`}>{ok ? 'Pass' : 'Fix'}</span>
                {text}
              </p>
            ))}
          </div>
          <div className="card">
            <h2>Copy CSS</h2>
            <pre className="code">{css}</pre>
            <button className="btn" onClick={copy}>
              {copied ? 'Copied' : 'Copy CSS'}
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
