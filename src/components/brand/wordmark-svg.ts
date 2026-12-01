import { WORDMARK_LETTERS, WORDMARK_RUPEE, WORDMARK_WIDTH, YEAR, YEAR_WIDTH } from "./logo-paths";
import { tokens } from "@/design/tokens";
import { BODY_D, KEYHOLE_D, PADLOCK_VIEWBOX, SHACKLE_D } from "./padlock-geometry";
import { WORDMARK_BOX } from "./wordmark-box";

/*
 * The "FinFo₹ge 2027" lettering as a standalone SVG file (public/brand/wordmark.svg).
 *
 * The outlined lettering is ~6 KB of path data. Inlined, it would be sent twice per page (once in
 * the HTML, once in the React payload) for every logo on the page, so pages reference this cached
 * file instead. Coordinates are the logo's 1600-wide artboard; WORDMARK_BOX (wordmark-box.ts) is the region.
 * Regenerate it with `UPDATE_BRAND_SVGS=1 npx vitest run wordmark-svg`; the test fails if it drifts.
 */

const WORD = { width: 1040, baseline: 712 } as const;
const YEAR_TYPE = { capHeight: 48, baseline: 838 } as const;

const p = new Map<string, string>(Object.entries(tokens.primitives));
const hex = (name: string) => p.get(name) ?? "#000000";

export function wordmarkSvg(): string {
  const ws = WORD.width / WORDMARK_WIDTH;
  const wx = 800 - WORD.width / 2;
  const ys = YEAR_TYPE.capHeight / 720;
  const yx = 800 - (YEAR_WIDTH * ys) / 2;
  const mid = YEAR_TYPE.baseline - YEAR_TYPE.capHeight / 2;
  const b = WORDMARK_BOX;
  const n = (v: number) => String(Math.round(v * 1e4) / 1e4);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n(b.x)} ${n(b.y)} ${n(b.width)} ${n(b.height)}">`,
    `<title>FinForge 2027</title>`,
    `<g transform="translate(${n(wx)} ${n(WORD.baseline)}) scale(${n(ws)})">`,
    `<path fill="${hex("peach/100")}" d="${WORDMARK_LETTERS}"/>`,
    `<path fill="${hex("lime/400")}" d="${WORDMARK_RUPEE}"/>`,
    `</g>`,
    `<g fill="${hex("sage/300")}">`,
    `<path d="M370 ${n(mid)}L610 ${n(mid - 2)}V${n(mid + 2)}Z"/>`,
    `<path d="M1230 ${n(mid)}L990 ${n(mid - 2)}V${n(mid + 2)}Z"/>`,
    `<path transform="translate(${n(yx)} ${n(YEAR_TYPE.baseline)}) scale(${n(ys)})" d="${YEAR}"/>`,
    `</g>`,
    `</svg>`,
    "",
  ].join("\n");
}

/** The padlock on its own (public/brand/padlock.svg), for places where it never animates. */
export function padlockSvg(): string {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${PADLOCK_VIEWBOX}">`,
    `<defs>`,
    `<linearGradient id="b" x1="661" y1="340" x2="939" y2="500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${hex("lime/300")}"/><stop offset=".45" stop-color="${hex("lime/400")}"/><stop offset="1" stop-color="${hex("lime/600")}"/></linearGradient>`,
    `<linearGradient id="s" x1="712" y1="190" x2="892" y2="340" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${hex("lime/300")}"/><stop offset="1" stop-color="${hex("lime/400")}"/></linearGradient>`,
    `</defs>`,
    `<path d="${SHACKLE_D}" fill="none" stroke="url(#s)" stroke-width="30"/>`,
    `<path d="${BODY_D}" fill="url(#b)"/>`,
    `<path d="${KEYHOLE_D}" fill="${hex("blackish/950")}"/>`,
    `</svg>`,
    "",
  ].join("\n");
}
