import { Fragment, useState } from 'react';
import ColorField from '../components/ColorField';
import { bestText, deltaE, simulate, Vision, VISIONS } from '../lib/color';

const START = [
  { name: 'Red', hex: '#d93025' },
  { name: 'Green', hex: '#188038' },
  { name: 'Blue', hex: '#1a73e8' },
  { name: 'Orange', hex: '#e37400' },
  { name: 'Purple', hex: '#7b1fa2' },
];
const ROWS: (Vision | 'normal')[] = ['normal', ...VISIONS];
const view = (hex: string, v: Vision | 'normal') => (v === 'normal' ? hex : simulate(hex, v));

export default function ColorBlindness() {
  const [pal, setPal] = useState(START);
  const setHex = (i: number, hex: string) =>
    setPal((p) => p.map((c, j) => (j === i ? { ...c, hex } : c)));

  const flags: { a: string; b: string; v: Vision; d: number }[] = [];
  for (const v of VISIONS)
    for (let i = 0; i < pal.length; i++)
      for (let j = i + 1; j < pal.length; j++) {
        const d = deltaE(simulate(pal[i].hex, v), simulate(pal[j].hex, v));
        if (d < 20) flags.push({ a: pal[i].name, b: pal[j].name, v, d });
      }
  flags.sort((x, y) => x.d - y.d);

  return (
    <>
      <h1>Color blindness simulator</h1>
      <p className="lead">
        See how your palette looks to people with different types of color vision. Use the Pick
        color buttons to choose each color, or type a hex code.
      </p>
      <div className="grid3">
        <section className="card">
          <h2>Palette</h2>
          {pal.map((c, i) => (
            <ColorField key={c.name} label={c.name} value={c.hex} onChange={(h) => setHex(i, h)} />
          ))}
        </section>
        <section className="card" style={{ gridColumn: 'span 2' }}>
          <h2>Your palette, four ways</h2>
          <div className="vscroll">
            <div className="vtable">
              <span />
              {pal.map((c) => (
                <b key={c.name} className="vhead">
                  {c.name}
                </b>
              ))}
              {ROWS.map((v) => (
                <Fragment key={v}>
                  <b className="vlabel">{v[0].toUpperCase() + v.slice(1)}</b>
                  {pal.map((c) => {
                    const h = view(c.hex, v);
                    return (
                      <div
                        key={c.name}
                        className="sq"
                        style={{ background: h, color: bestText(h) }}
                      >
                        {h}
                      </div>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>
          <h3>Problems found</h3>
          {flags.length === 0 ? (
            <p>No pairs are hard to tell apart.</p>
          ) : (
            flags.slice(0, 4).map((f) => (
              <p key={`${f.a}${f.b}${f.v}`} className="check">
                <span className="badge no">Hard to tell apart</span>
                {f.a} and {f.b} with {f.v} (difference {f.d.toFixed(0)}, aim for 20 or more)
              </p>
            ))
          )}
          <p className="muted">
            Tip: add an icon or text label so color is never the only signal, and pair blue with
            orange.
          </p>
        </section>
      </div>
    </>
  );
}
