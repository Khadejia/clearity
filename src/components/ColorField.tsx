import { useEffect, useId, useState } from 'react';
import { isHex } from '../lib/color';

const QUICK: [string, string][] = [
  ['Black', '#000000'],
  ['Dark gray', '#333333'],
  ['Gray', '#767676'],
  ['White', '#ffffff'],
  ['Navy', '#1a2030'],
  ['Blue', '#1d4ed8'],
  ['Green', '#15803d'],
  ['Red', '#b91c1c'],
];

interface Props {
  label: string;
  value: string;
  onChange: (hex: string) => void;
  quick?: boolean;
}

export default function ColorField({ label, value, onChange, quick = false }: Props) {
  const id = useId();
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);

  const commit = (v: string) => {
    setDraft(v);
    if (isHex(v)) onChange(v.toLowerCase());
  };

  return (
    <div className="field">
      <label htmlFor={id} className="flabel">
        {label}
      </label>
      <div className="row wrap">
        {/* The real color input sits invisibly over the whole button, so clicking anywhere opens the picker. */}
        <label className="pick">
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={`${label}: pick a color`}
          />
          <i className="sw" style={{ background: value }} />
          Pick color
        </label>
        <span className="or">or</span>
        <label className="hexbox">
          <span>Hex</span>
          <input
            id={id}
            value={draft}
            onChange={(e) => commit(e.target.value)}
            spellCheck={false}
            placeholder="#1a2030"
          />
        </label>
      </div>
      {quick && (
        <div className="quick" role="group" aria-label={`${label}: quick picks`}>
          {QUICK.map(([name, hex]) => (
            <button
              key={hex}
              type="button"
              className="qs"
              style={{ background: hex }}
              aria-label={`${name}, ${hex}`}
              aria-pressed={value === hex}
              onClick={() => onChange(hex)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
