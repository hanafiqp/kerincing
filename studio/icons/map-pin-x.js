// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-x", label: "Map pin x", group: "Basic places & time", story: "Pin hops, x shakes no", color: "#F04A50", accent: "#FFC83D", accent2: "#FFB547",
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
    <path d="M32.07 31.13 A1.45 1.45 0 0 1 34.13 29.07 L39.93 34.87 A1.45 1.45 0 0 1 37.87 36.93 Z" fill="#fff"/>
    <path d="M37.87 29.07 A1.45 1.45 0 0 1 39.93 31.13 L34.13 36.93 A1.45 1.45 0 0 1 32.07 34.87 Z" fill="#fff"/>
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
    <path class="ko" d="M32.07 31.13 A1.45 1.45 0 0 1 34.13 29.07 L39.93 34.87 A1.45 1.45 0 0 1 37.87 36.93 Z"/>
    <path class="ko" d="M37.87 29.07 A1.45 1.45 0 0 1 39.93 31.13 L34.13 36.93 A1.45 1.45 0 0 1 32.07 34.87 Z"/>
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
    <path d="M33.1 30.1 L38.9 35.9 M38.9 30.1 L33.1 35.9"/>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "pin" },
    { verb: "ring", part: "mark", pivot: [36, 33], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
