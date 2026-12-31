// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-share", label: "Map pin share", group: "Places on the map", story: "Pin hops, share spreads", color: "#F04A50", accent: "#3F9BFF", accent2: "#FFB547",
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
    <path class="sh" d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.3 33 A8.7 8.7 0 1 0 44.7 33 A8.7 8.7 0 1 0 27.3 33 Z" fill="#3F9BFF"/>
    <path d="M38.9 30 Q38.5 29.23 37.73 29.63 L31.92 32.63 Q31.21 33 31.92 33.37 L37.73 36.37 Q38.5 36.77 38.9 36 L38.9 36 Q39.3 35.23 38.53 34.83 L35.7 33.37 Q34.99 33 35.7 32.63 L38.53 31.17 Q39.3 30.77 38.9 30 Z" fill="#fff"/>
    <path d="M37.35 30 A1.55 1.55 0 1 0 40.45 30 A1.55 1.55 0 1 0 37.35 30 Z" fill="#fff"/>
    <path d="M31.55 33 A1.55 1.55 0 1 0 34.65 33 A1.55 1.55 0 1 0 31.55 33 Z" fill="#fff"/>
    <path d="M37.35 36 A1.55 1.55 0 1 0 40.45 36 A1.55 1.55 0 1 0 37.35 36 Z" fill="#fff"/>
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
    <path class="ko" d="M38.9 30 Q38.5 29.23 37.73 29.63 L31.92 32.63 Q31.21 33 31.92 33.37 L37.73 36.37 Q38.5 36.77 38.9 36 L38.9 36 Q39.3 35.23 38.53 34.83 L35.7 33.37 Q34.99 33 35.7 32.63 L38.53 31.17 Q39.3 30.77 38.9 30 Z"/>
    <path class="ko" d="M37.35 30 A1.55 1.55 0 1 0 40.45 30 A1.55 1.55 0 1 0 37.35 30 Z"/>
    <path class="ko" d="M31.55 33 A1.55 1.55 0 1 0 34.65 33 A1.55 1.55 0 1 0 31.55 33 Z"/>
    <path class="ko" d="M37.35 36 A1.55 1.55 0 1 0 40.45 36 A1.55 1.55 0 1 0 37.35 36 Z"/>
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
    <path d="M38.9 30 L33.1 33 L38.9 36"/>
    <circle class="s lt" cx="38.9" cy="30" r="1.4"/>
    <circle class="s lt" cx="33.1" cy="33" r="1.4"/>
    <circle class="s lt" cx="38.9" cy="36" r="1.4"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
