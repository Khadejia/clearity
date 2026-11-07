import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Range from './Range';
import { FONTS, FontKey, PRESETS, useSettings } from '../settings';

/** Quick personal settings, available on every page. The Typography page is the full lab. */
export default function ReadingSettings() {
  const ref = useRef<HTMLDialogElement>(null);
  const { settings: s, update } = useSettings();
  const close = () => ref.current?.close();

  return (
    <>
      <button className="btn outline push" onClick={() => ref.current?.showModal()}>
        Reading settings
      </button>
      {/* A native dialog gives us focus trapping and Escape-to-close for free. */}
      <dialog
        ref={ref}
        className="panel"
        aria-labelledby="rs-title"
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="panel-body">
          <div className="row between">
            <h2 id="rs-title">Reading settings</h2>
            <button className="btn ghost small" onClick={close}>
              Close
            </button>
          </div>
          <p className="muted">
            Change how this whole site looks and reads. Your choices are saved in this browser.
          </p>
          <h3>Preset</h3>
          <div className="row wrap">
            {Object.entries(PRESETS).map(([key, p]) => (
              <button key={key} className="btn ghost small" onClick={() => update(p.settings)}>
                {p.label}
              </button>
            ))}
          </div>
          <h3>Font</h3>
          <select
            className="text"
            value={s.font}
            onChange={(e) => update({ font: e.target.value as FontKey })}
            aria-label="Font"
          >
            {(Object.keys(FONTS) as FontKey[]).map((k) => (
              <option key={k} value={k}>
                {FONTS[k].label}
              </option>
            ))}
          </select>
          <h3>Size and spacing</h3>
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
          <div className="row between">
            <button className="btn ghost small" onClick={() => update(PRESETS.default.settings)}>
              Reset
            </button>
            <Link to="/typography" onClick={close}>
              Open the full Typography lab
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
