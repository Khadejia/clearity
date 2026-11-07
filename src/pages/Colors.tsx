import { useState } from 'react';
import ColorField from '../components/ColorField';
import Badge from '../components/Badge';
import { bestText, contrast, fixText, shades } from '../lib/color';

export default function Colors() {
  const [fg, setFg] = useState('#7c8ba1');
  const [bg, setBg] = useState('#f4f7fb');
  const [base, setBase] = useState('#2f6fed');
  const [copied, setCopied] = useState('');
  const ratio = contrast(fg, bg);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      setCopied('');
    }
  };

  return (
    <>
      <h1>Color and accessibility toolbox</h1>
      <p className="lead">
        Choose a text color and a background color, then see whether people can read them. Use the
        Pick color buttons, or type a hex code if you already have one.
      </p>
      <div className="split">
        <div>
          <div className="grid2">
            <section className="card">
              <h2>Colors</h2>
              <ColorField label="Text color" value={fg} onChange={setFg} quick />
              <ColorField label="Background color" value={bg} onChange={setBg} quick />
              <button
                className="btn"
                onClick={() => {
                  setFg(bg);
                  setBg(fg);
                }}
              >
                Swap colors
              </button>
            </section>
            <section className="card preview" style={{ background: bg, color: fg }}>
              <h2>Sample heading</h2>
              <p>This is how body text looks with your chosen colors on this background.</p>
              <button className="btn" style={{ background: fg, color: bg, borderColor: fg }}>
                Button
              </button>
            </section>
          </div>
          <section className="card">
            <h2>Contrast</h2>
            <p className="big">{ratio.toFixed(1)}:1</p>
            <div className="badges">
              <Badge ok={ratio >= 4.5} label="AA text" />
              <Badge ok={ratio >= 3} label="AA large text" />
              <Badge ok={ratio >= 7} label="AAA text" />
              <Badge ok={ratio >= 4.5} label="AAA large text" />
            </div>
            <h3>Suggested fixes</h3>
            {(
              [
                ['AA', 4.5],
                ['AAA', 7],
              ] as const
            ).map(([name, target]) => {
              const c = fixText(fg, bg, target);
              return (
                <div key={name} className="row fix">
                  <i className="chip" style={{ background: c }} />
                  <span>
                    {c} ({contrast(c, bg).toFixed(1)}:1, {name})
                  </span>
                  <button className="btn small" onClick={() => setFg(c)}>
                    Use this text color
                  </button>
                </div>
              );
            })}
          </section>
        </div>

        <aside className="card note" aria-labelledby="aa-title">
          <h2 id="aa-title">What do AA and AAA mean?</h2>
          <p>
            They are two levels of the web accessibility standard (WCAG). Each one sets the minimum
            contrast ratio between text and its background. The ratio runs from 1:1 (no difference)
            to 21:1 (black on white).
          </p>
          <dl>
            <dt>AA</dt>
            <dd>
              The common goal for websites. Normal text needs at least <b>4.5:1</b>. Large text
              needs <b>3:1</b>.
            </dd>
            <dt>AAA</dt>
            <dd>
              The enhanced level, easier for people with low vision. Normal text needs <b>7:1</b>.
              Large text needs <b>4.5:1</b>.
            </dd>
            <dt>Large text</dt>
            <dd>24 px or bigger, or 18.66 px or bigger in bold.</dd>
          </dl>
          <p className="muted">
            Aim for AA on everything and AAA for long reading. Icons and button borders need at
            least 3:1.
          </p>
        </aside>
      </div>

      <section className="card">
        <h2>Shade scale</h2>
        <ColorField label="Base color" value={base} onChange={setBase} quick />
        <div className="scale">
          {shades(base).map(({ step, hex }) => (
            <button
              key={step}
              className="shade"
              style={{ background: hex, color: bestText(hex) }}
              onClick={() => copy(hex)}
              aria-label={`Copy ${hex}`}
            >
              <b>{step}</b>
              <small>{hex}</small>
            </button>
          ))}
        </div>
        <p role="status" className="muted">
          {copied ? `Copied ${copied}` : 'Select a shade to copy its hex code.'}
        </p>
      </section>
    </>
  );
}
