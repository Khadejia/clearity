type RGB = [number, number, number];
export type Vision = 'protanopia' | 'deuteranopia' | 'tritanopia';
export const VISIONS: Vision[] = ['protanopia', 'deuteranopia', 'tritanopia'];

export const isHex = (h: string) => /^#[0-9a-fA-F]{6}$/.test(h);

const lin = (c: number) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};
const unlin = (v: number) => {
  const c = Math.min(1, Math.max(0, v));
  return Math.round(255 * (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055));
};

const toRgb = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];
const toHex = (c: RGB) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const linRgb = (h: string): RGB => toRgb(h).map(lin) as RGB;

export const luminance = (h: string) => {
  const [r, g, b] = linRgb(h);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG contrast ratio between two hex colors (1 to 21). */
export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

export const mix = (a: string, b: string, t: number) => {
  const x = toRgb(a);
  const y = toRgb(b);
  return toHex(x.map((v, i) => v * (1 - t) + y[i] * t) as RGB);
};

export const bestText = (bg: string) =>
  contrast(bg, '#111111') >= contrast(bg, '#ffffff') ? '#111111' : '#ffffff';

/** Nudge `fg` toward black or white until it reaches the target contrast against `bg`. */
export function fixText(fg: string, bg: string, target: number) {
  const end = luminance(bg) > 0.5 ? '#000000' : '#ffffff';
  for (let i = 0; i <= 100; i++) {
    const c = mix(fg, end, i / 100);
    if (contrast(c, bg) >= target) return c;
  }
  return end;
}

const LIGHT: [number, number][] = [
  [50, 0.92],
  [100, 0.8],
  [200, 0.62],
  [300, 0.42],
  [400, 0.2],
  [500, 0],
];
const DARK: [number, number][] = [
  [600, 0.15],
  [700, 0.3],
  [800, 0.45],
  [900, 0.6],
];
export const shades = (base: string) => [
  ...LIGHT.map(([step, t]) => ({ step, hex: mix(base, '#ffffff', t) })),
  ...DARK.map(([step, t]) => ({ step, hex: mix(base, '#000000', t) })),
];

// Color-vision deficiency matrices (Machado et al. 2009, severity 1.0), applied in linear RGB.
const M: Record<Vision, number[][]> = {
  protanopia: [
    [0.152286, 1.052583, -0.204868],
    [0.114503, 0.786281, 0.099216],
    [-0.003882, -0.048116, 1.051998],
  ],
  deuteranopia: [
    [0.367322, 0.860646, -0.227968],
    [0.280085, 0.672501, 0.047413],
    [-0.01182, 0.04294, 0.968881],
  ],
  tritanopia: [
    [1.255528, -0.076749, -0.178779],
    [-0.078411, 0.930809, 0.147602],
    [0.004733, 0.691367, 0.3039],
  ],
};

export const simulate = (hex: string, v: Vision) => {
  const c = linRgb(hex);
  return toHex(M[v].map((r) => unlin(r[0] * c[0] + r[1] * c[1] + r[2] * c[2])) as RGB);
};

const lab = (hex: string): [number, number, number] => {
  const [r, g, b] = linRgb(hex);
  const x = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047;
  const y = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
  const f = (t: number) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(y) - 16, 500 * (f(x) - f(y)), 200 * (f(y) - f(z))];
};

/** Perceptual color difference (CIE76). Below about 20, two colors are easy to confuse. */
export const deltaE = (a: string, b: string) => {
  const p = lab(a);
  const q = lab(b);
  return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
};
