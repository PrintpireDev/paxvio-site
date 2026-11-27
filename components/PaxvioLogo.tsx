/**
 * THE PAXVIO LOGO (final, approved by Berlin 2026-11-26: option #1, merch-ready).
 *
 * Path data is copied by script from Paxvio-inc/brand/logo-final-2026-11-26/svg/ (paxvio-mark-reversed.svg,
 * paxvio-logo-reversed.svg). Never redraw or edit these paths by hand; regenerate from the SVGs instead.
 * Brand rules (brand kit, page 06): no gradients, glows, shadows, stretching or recoloring outside the tones below.
 *
 * Tones: onDark = gold chevron + pearl blade/name (navy backgrounds, the site default)
 *        onLight = gold chevron + navy blade/name (white or off-white backgrounds)
 *        navy | white | gold = one color (stamps, foil, watermarks)
 */
const MARK_CHEVRON = "M1.27 4.38L39.17 33.61Q39.8 34.1 40.47 33.66L87.8 2.16Q88.8 1.5 88.05 2.44L36.24 68.2Q35.37 69.3 34.71 68.07L0.76 4.81Q0 3.4 1.27 4.38Z";
const MARK_BLADE = "M88.16 10.71L38.12 74.21Q37.5 75 38.18 75.73L53.68 92.32Q54.5 93.2 54.99 92.11L90.61 13.27Q90.85 12.72 90.44 12.29L88.94 10.68Q88.53 10.24 88.16 10.71Z";
const NAME_GLYPHS = [
  "M5.8 24V-50H20.3L21.1 -43.9Q23.2 -47.4 27.6 -49.5Q32 -51.6 37.3 -51.6Q44.3 -51.6 49.6 -48.5Q54.9 -45.4 57.9 -39.65Q60.9 -33.9 60.9 -25.8Q60.9 -17.9 58.15 -11.75Q55.4 -5.6 50.15 -2.1Q44.9 1.4 37.4 1.4Q32.2 1.4 27.8 -0.4Q23.4 -2.2 21.2 -5V24ZM21.3 -25Q21.3 -21.3 22.85 -18.45Q24.4 -15.6 27.15 -14.05Q29.9 -12.5 33.5 -12.5Q37.2 -12.5 39.85 -14.1Q42.5 -15.7 43.95 -18.5Q45.4 -21.3 45.4 -25Q45.4 -28.7 43.95 -31.5Q42.5 -34.3 39.85 -35.9Q37.2 -37.5 33.5 -37.5Q29.9 -37.5 27.15 -35.95Q24.4 -34.4 22.85 -31.6Q21.3 -28.8 21.3 -25Z",
  "M84.9 1.3Q77 1.3 72.35 -3.05Q67.7 -7.4 67.7 -14.7Q67.7 -21.6 72.45 -25.7Q77.2 -29.8 86.2 -30.5L100.2 -31.6V-32.4Q100.2 -34.9 99.2 -36.55Q98.2 -38.2 96.35 -39.05Q94.5 -39.9 91.7 -39.9Q86.8 -39.9 84.25 -38.1Q81.7 -36.3 81.7 -32.9H68.9Q68.9 -38.6 71.8 -42.8Q74.7 -47 80.05 -49.3Q85.4 -51.6 92.5 -51.6Q99.8 -51.6 104.85 -49Q109.9 -46.4 112.55 -41.4Q115.2 -36.4 115.2 -29.2V0H101.6L100.6 -6.6Q99.4 -3.2 94.95 -0.95Q90.5 1.3 84.9 1.3ZM90.3 -10.1Q94.7 -10.1 97.5 -12.25Q100.3 -14.4 100.3 -18.7V-21.4L92.5 -20.7Q87.5 -20.3 85.45 -19.05Q83.4 -17.8 83.4 -15.4Q83.4 -12.7 85.1 -11.4Q86.8 -10.1 90.3 -10.1Z",
  "M138.9 0H121.4L138.2 -24.2L121.4 -50H139.2L148.4 -34.8L157 -50H174.2L157.7 -24.5L173.6 0H155.9L147.3 -14.4Z",
  "M195.2 0 175.7 -50H192.3L198.4 -32.5Q200.3 -27 201.65 -22.65Q203 -18.3 203.3 -16.6Q203.8 -18.8 205.25 -23.2Q206.7 -27.6 208.6 -32.5L215.3 -50H231.3L210.4 0Z",
  "M237.6 0V-50H253V0ZM245.2 -57.8Q241.5 -57.8 238.95 -60.35Q236.4 -62.9 236.4 -66.6Q236.4 -70.3 238.95 -72.8Q241.5 -75.3 245.2 -75.3Q248.8 -75.3 251.35 -72.8Q253.9 -70.3 253.9 -66.6Q253.9 -62.9 251.35 -60.35Q248.8 -57.8 245.2 -57.8Z",
  "M261.9 -25.1Q261.9 -33 265.45 -38.95Q269 -44.9 275.25 -48.2Q281.5 -51.5 289.5 -51.5Q297.5 -51.5 303.7 -48.2Q309.9 -44.9 313.45 -38.95Q317 -33 317 -25.1Q317 -17.2 313.45 -11.3Q309.9 -5.4 303.7 -2.1Q297.5 1.2 289.5 1.2Q281.5 1.2 275.25 -2.1Q269 -5.4 265.45 -11.3Q261.9 -17.2 261.9 -25.1ZM277.4 -25.2Q277.4 -21.4 278.95 -18.55Q280.5 -15.7 283.2 -14.15Q285.9 -12.6 289.5 -12.6Q293.1 -12.6 295.8 -14.15Q298.5 -15.7 300 -18.55Q301.5 -21.4 301.5 -25.2Q301.5 -29 300 -31.8Q298.5 -34.6 295.8 -36.15Q293.1 -37.7 289.5 -37.7Q285.9 -37.7 283.2 -36.15Q280.5 -34.6 278.95 -31.8Q277.4 -29 277.4 -25.2Z",
];

export type LogoTone = "onDark" | "onLight" | "navy" | "white" | "gold";
const GOLD = "#C9A84C";
const INK: Record<LogoTone, [string, string]> = {
  onDark: [GOLD, "#E8E6E1"],
  onLight: [GOLD, "#0A1628"],
  navy: ["#0A1628", "#0A1628"],
  white: ["#FFFFFF", "#FFFFFF"],
  gold: [GOLD, GOLD],
};

type Props = { tone?: LogoTone; className?: string; title?: string };
const a11y = (title?: string) =>
  title ? ({ role: "img", "aria-label": title } as const) : ({ "aria-hidden": true } as const);

/** The mark alone. `size` is the height in px; the width is about the same (viewBox 92.85 x 93.7). */
export function PaxvioMark({ size = 40, tone = "onDark", className = "", title }: Props & { size?: number }) {
  const [chevron, blade] = INK[tone];
  return (
    <svg width={Math.round((size * 92.85) / 93.7)} height={size} viewBox="-1 0.5 92.85 93.7" className={className} xmlns="http://www.w3.org/2000/svg" {...a11y(title)}>
      <path d={MARK_CHEVRON} fill={chevron} />
      <path d={MARK_BLADE} fill={blade} />
    </svg>
  );
}

/** The full logo: mark + "paxvio" (Satoshi 900 as outlines). `height` in px; width = height x 3.195. */
export function PaxvioLogo({ height = 28, tone = "onDark", className = "", title }: Props & { height?: number }) {
  const [chevron, ink] = INK[tone];
  return (
    <svg width={Math.round((height * 427.8) / 133.91)} height={height} viewBox="0 -105.91 427.8 133.91" className={className} xmlns="http://www.w3.org/2000/svg" {...a11y(title)}>
      <g transform="translate(0 -105.61) scale(1.13)">
        <path d={MARK_CHEVRON} fill={chevron} />
        <path d={MARK_BLADE} fill={ink} />
      </g>
      <g transform="translate(107.7 0)">
        {NAME_GLYPHS.map((d, i) => (
          <path key={i} d={d} fill={ink} />
        ))}
      </g>
    </svg>
  );
}
