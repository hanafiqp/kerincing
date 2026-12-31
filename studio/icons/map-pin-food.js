// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-food", label: "Map pin food", group: "Places on the map", story: "Pin hops, fork and knife clink", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
  body: "plastic", size: 0.5,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z" fill="#FFB547"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#C02E36" transform="translate(0 1.4)"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z" fill="#F04A50"/>
    <circle cx="24" cy="18" r="5" fill="#FFE3E3"/>
    <path class="hl" d="M16.5 17 A7.5 7.5 0 0 1 21 10.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#FFC83D"/>
    <path d="M32 28.7 Q31.27 28.7 31.27 29.43 L31.27 30.85 Q31.27 31.65 31.9 32.15 L32.88 32.93 Q33.5 33.43 34.12 32.93 L35.1 32.15 Q35.73 31.65 35.73 30.85 L35.73 29.43 Q35.73 28.7 35 28.7 L35 28.7 Q34.27 28.7 34.27 29.43 L34.27 30.46 Q34.27 30.95 33.89 31.26 L33.89 31.26 Q33.5 31.57 33.11 31.26 L33.11 31.26 Q32.73 30.95 32.73 30.46 L32.73 29.43 Q32.73 28.7 32 28.7 Z" fill="#fff"/>
    <path d="M33.5 28.7 Q32.77 28.7 32.77 29.43 L32.77 36.67 Q32.77 37.4 33.5 37.4 L33.5 37.4 Q34.23 37.4 34.23 36.67 L34.23 29.43 Q34.23 28.7 33.5 28.7 Z" fill="#fff"/>
    <path d="M39 33.6 Q38.27 33.6 38.27 34.33 L38.27 36.67 Q38.27 37.4 39 37.4 L39 37.4 Q39.73 37.4 39.73 36.67 L39.73 34.33 Q39.73 33.6 39 33.6 Z" fill="#fff"/>
    <path d="M38.2 28.3 C40.2 29 40.6 32 40.1 34.2 H38.2 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="spot">
    <path d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <path d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="ko" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z"/>
    <path class="ko" d="M32 28.7 Q31.27 28.7 31.27 29.43 L31.27 30.85 Q31.27 31.65 31.9 32.15 L32.88 32.93 Q33.5 33.43 34.12 32.93 L35.1 32.15 Q35.73 31.65 35.73 30.85 L35.73 29.43 Q35.73 28.7 35 28.7 L35 28.7 Q34.27 28.7 34.27 29.43 L34.27 30.46 Q34.27 30.95 33.89 31.26 L33.89 31.26 Q33.5 31.57 33.11 31.26 L33.11 31.26 Q32.73 30.95 32.73 30.46 L32.73 29.43 Q32.73 28.7 32 28.7 Z"/>
    <path class="ko" d="M33.5 28.7 Q32.77 28.7 32.77 29.43 L32.77 36.67 Q32.77 37.4 33.5 37.4 L33.5 37.4 Q34.23 37.4 34.23 36.67 L34.23 29.43 Q34.23 28.7 33.5 28.7 Z"/>
    <path class="ko" d="M39 33.6 Q38.27 33.6 38.27 34.33 L38.27 36.67 Q38.27 37.4 39 37.4 L39 37.4 Q39.73 37.4 39.73 36.67 L39.73 34.33 Q39.73 33.6 39 33.6 Z"/>
    <path class="ko" d="M38.2 28.3 C40.2 29 40.6 32 40.1 34.2 H38.2 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="spot">
    <path class="s a2" d="M13.5 41 A10.5 3 0 1 0 34.5 41 A10.5 3 0 1 0 13.5 41 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M24 41 C19.5 35.5 12 28 12 18 A12 12 0 0 1 36 18 C36 28 28.5 35.5 24 41 Z"/>
    <circle class="s lt" cx="24" cy="18" r="5"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="36" cy="33" r="8.7"/>
    <path class="s lt" d="M38.2 28.3 C40.2 29 40.6 32 40.1 34.2 H38.2 Z"/>
    <path d="M32 28.7 L32 31.3 L33.5 32.5 L35 31.3 L35 28.7 M33.5 28.7 L33.5 37.4 M39 33.6 L39 37.4"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "ring", pivot: [36, 33], amp: 14, cycles: 2, tone: "none", sfx: "clink", delay: 150 },
  ],
};
