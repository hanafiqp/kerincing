// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "backpack-user", label: "Backpack user", group: "Stock & transport actions", story: "Bag is packed, face nods", color: "#E0483E", accent: "#20C997",
  body: "cloth", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M20 11 V9 A4 4 0 0 1 28 9 V11" fill="none" stroke="#AE2C24" stroke-width="2.6" stroke-linecap="round"/>
    <path class="sh" d="M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z" fill="#AE2C24" transform="translate(0 1.6)"/>
    <path d="M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z" fill="#E0483E"/>
    <rect class="dt" x="11.5" y="16" width="2" height="22" rx="1" fill="#AE2C24"/>
    <rect class="dt" x="34.5" y="16" width="2" height="22" rx="1" fill="#AE2C24"/>
    <rect class="dt" x="17" y="16.5" width="14" height="1.6" rx=".8" fill="#AE2C24"/>
    <rect class="hl" x="16" y="13.5" width="8" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    <path d="M16 26 H32 A3 3 0 0 1 35 29 V33 H13 V29 A3 3 0 0 1 16 26 Z" fill="#7A1F19"/>
    <g data-part="pocket">
    <path class="sh" d="M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z" fill="#AE2C24" transform="translate(0 1.2)"/>
    <path d="M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z" fill="#F06A5E"/>
    <path class="dt" d="M16 28 H32" stroke="#AE2C24" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="1.2 1.2"/>
    <rect data-part="pull" x="16" y="29" width="3.2" height="5" rx="1.4" fill="#FFD6D1"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z" fill="#20C997"/>
    <g data-part="face">
    <path class="sh" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#1c9a7c" transform="translate(0 1.1)"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z" fill="#20C997"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M18.7 11 V9 A5.3 5.3 0 0 1 29.3 9 V11 H26.7 V9 A2.7 2.7 0 0 0 21.3 9 V11 Z"/>
    <path class="gap" d="M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z"/>
    <path d="M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z"/>
    <rect class="ko dt" x="11.5" y="16" width="2" height="22" rx="1"/>
    <rect class="ko dt" x="34.5" y="16" width="2" height="22" rx="1"/>
    <rect class="ko dt" x="17" y="16.5" width="14" height="1.6" rx=".8"/>
    <path class="ko" d="M16 26 H32 A3 3 0 0 1 35 29 V33 H13 V29 A3 3 0 0 1 16 26 Z"/>
    <g data-part="pocket">
    <path class="gap" d="M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z"/>
    <path d="M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z"/>
    <rect data-part="pull" class="ko" x="16" y="29" width="3.2" height="5" rx="1.4"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <path d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="gap" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    <path d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <path d="M20 11 V9 A4 4 0 0 1 28 9 V11"/>
    <path class="s" d="M17 10 H31 A8 8 0 0 1 39 18 V40 A3 3 0 0 1 36 43 H12 A3 3 0 0 1 9 40 V18 A8 8 0 0 1 17 10 Z"/>
    <path class="dt" d="M17 17.3 H31"/>
    <path class="s lt" d="M16 26 H32 A3 3 0 0 1 35 29 V33 H13 V29 A3 3 0 0 1 16 26 Z"/>
    <g data-part="pocket">
    <path class="s" d="M16 26 H32 A3 3 0 0 1 35 29 V37 A3 3 0 0 1 32 40 H16 A3 3 0 0 1 13 37 V29 A3 3 0 0 1 16 26 Z"/>
    <path data-part="pull" d="M17.6 30 V33"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M27.28 43.18 V41.88 A6.24 6.24 0 0 1 33.52 36.16 H37.68 A6.24 6.24 0 0 1 43.92 41.88 V43.18 Z"/>
    <g data-part="face">
    <path class="s ac" d="M31.31 30.18 A4.29 4.29 0 1 0 39.89 30.18 A4.29 4.29 0 1 0 31.31 30.18 Z"/>
    </g>
    </g>`,
  pen: { 1: [20.6, 7.4], 3: "M33.7 29.5 L14.3 29.5" },
  parts: { base: null, pocket: "base", pull: "pocket", mark: null, face: "mark" },
  motion: [
    { verb: "slide", by: [0, -2.4], hold: 50, sfx: "boot", part: "base" },
    { verb: "ring", part: "face", pivot: [35.6, 34.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
