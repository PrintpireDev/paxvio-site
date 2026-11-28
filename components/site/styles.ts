/**
 * The paxvio.com design system as class strings (moved out of app/page.tsx, PAX-99, 2026-11-27).
 * Every page uses these so the approved look (type scale, radii, colors) cannot drift between pages.
 */

export const WRAP = "mx-auto max-w-[1200px] px-6";

/** Page title in a navy hero. */
export const H1 = "text-[clamp(40px,5vw,62px)] font-bold leading-[1.04] tracking-[-0.025em] text-white text-balance";
/** Section title, large. */
export const H2 = "mt-3 text-[clamp(30px,3.4vw,44px)] font-bold leading-[1.1] tracking-[-0.015em] text-balance";
/** Section title, medium (feature sections). */
export const H2_SM = "mt-3 text-[clamp(28px,3vw,40px)] font-bold leading-[1.12] tracking-[-0.015em] text-balance";
/** Section title, small (cards that hold a whole section). */
export const H2_XS = "mt-3 text-[clamp(26px,2.6vw,34px)] font-bold leading-[1.15] tracking-[-0.01em] text-balance";

/** Card heading. */
export const H3 = "text-[21px] font-bold leading-tight";

/** White card on the off-white page. */
export const CARD = "rounded-[18px] border border-[#E5E2DA] bg-white";
/** Card on a navy background. */
export const CARD_DARK = "rounded-[14px] border border-[#22324B] bg-[#0E1D33]";

export const MUTED = "text-[#4A5263]";
export const MUTED_DARK = "text-[#B9C0CC]";

export const BTN_GOLD =
  "inline-flex min-h-12 items-center justify-center rounded-xl text-center bg-gold px-6 py-3.5 text-base font-bold text-navy transition-colors hover:bg-light-gold";
export const BTN_GHOST_DARK =
  "inline-flex min-h-12 items-center justify-center rounded-xl text-center border border-[#3A4A63] px-6 py-3.5 text-base font-semibold text-pearl transition-colors hover:border-gold hover:text-white";
/** The quieter, outlined button on a light background (the transitional ask beside the gold one). */
export const BTN_GHOST_LIGHT =
  "inline-flex min-h-12 items-center justify-center rounded-xl text-center border border-[#C9C4B8] bg-white px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:border-navy";
export const BTN_NAVY =
  "inline-flex min-h-12 items-center justify-center rounded-xl text-center bg-navy px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-navy-80";
/** Bold text link with an underline on hover, for "See more" style links. */
export const TEXT_LINK = "font-bold text-navy underline-offset-4 hover:underline";
