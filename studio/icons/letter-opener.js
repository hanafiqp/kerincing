// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-opener", label: "Letter opener", group: "Desk & paper", story: "One clean cut", color: "#A3B1CC", accent: "#FF5263",
  body: "metal", size: 0.1,
  glass: { front: ["blade"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M19.47 26.55 L21.45 28.53 A3 3 45 0 1 21.45 32.77 L13.68 40.55 A3 3 45 0 1 9.43 40.55 L7.45 38.57 A3 3 45 0 1 7.45 34.32 L15.23 26.55 A3 3 45 0 1 19.47 26.55 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M19.47 26.55 L21.45 28.53 A3 3 45 0 1 21.45 32.77 L13.68 40.55 A3 3 45 0 1 9.43 40.55 L7.45 38.57 A3 3 45 0 1 7.45 34.32 L15.23 26.55 A3 3 45 0 1 19.47 26.55 Z" fill="#FF5263"/>
    </g>
    <g data-part="blade">
    <path class="sh" d="M40.97 7.03 L37.15 17.35 L23.01 31.5 L16.5 24.99 L30.65 10.85 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M40.97 7.03 L37.15 17.35 L23.01 31.5 L16.5 24.99 L30.65 10.85 Z" fill="#A3B1CC"/>
    <path d="M33.9 14.1 L24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M19.47 26.55 L21.45 28.53 A3 3 45 0 1 21.45 32.77 L13.68 40.55 A3 3 45 0 1 9.43 40.55 L7.45 38.57 A3 3 45 0 1 7.45 34.32 L15.23 26.55 A3 3 45 0 1 19.47 26.55 Z"/>
    <path d="M19.47 26.55 L21.45 28.53 A3 3 45 0 1 21.45 32.77 L13.68 40.55 A3 3 45 0 1 9.43 40.55 L7.45 38.57 A3 3 45 0 1 7.45 34.32 L15.23 26.55 A3 3 45 0 1 19.47 26.55 Z"/>
    </g>
    <g data-part="blade">
    <path class="gap" d="M40.97 7.03 L37.15 17.35 L23.01 31.5 L16.5 24.99 L30.65 10.85 Z"/>
    <path d="M40.97 7.03 L37.15 17.35 L23.01 31.5 L16.5 24.99 L30.65 10.85 Z"/>
    <path class="ko" d="M33.83 14.03 Q32.98 13.18 32.13 14.03 L23.93 22.24 Q23.08 23.08 23.93 23.93 L24.07 24.07 Q24.92 24.92 25.76 24.07 L33.97 15.87 Q34.82 15.02 33.97 14.17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M19.47 26.55 L21.45 28.53 A3 3 45 0 1 21.45 32.77 L13.68 40.55 A3 3 45 0 1 9.43 40.55 L7.45 38.57 A3 3 45 0 1 7.45 34.32 L15.23 26.55 A3 3 45 0 1 19.47 26.55 Z"/>
    </g>
    <g data-part="blade">
    <path class="s" d="M40.97 7.03 L37.15 17.35 L23.01 31.5 L16.5 24.99 L30.65 10.85 Z"/>
    <path d="M33.9 14.1 L24 24"/>
    </g>
    </g>`,
  pen: { 0: [10.4, 6.2], 1: [2, 6.2] },
  parts: { all: null, handle: "all", blade: "all" },
  motion: [
    { verb: "slide", part: "all", by: [4, -4], hold: 50, sfx: "snip" },
  ],
};
