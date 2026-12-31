// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "map-pin-clock", label: "Map pin clock", group: "Places on the map", story: "Pin hops, hands tick", color: "#F04A50", accent: "#B98CFF", accent2: "#FFB547",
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
    <path class="sh" d="M27 33 A9 9 0 1 0 45 33 A9 9 0 1 0 27 33 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M27 33 A9 9 0 1 0 45 33 A9 9 0 1 0 27 33 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M37.1 33 A1.1 1.1 0 0 1 34.9 33 L34.9 28.32 A1.1 1.1 0 0 1 37.1 28.32 Z" fill="#fff"/>
    <path d="M35.49 33.97 A1.1 1.1 0 0 1 36.51 32.03 L39.93 33.83 A1.1 1.1 0 0 1 38.91 35.77 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M27 33 A9 9 0 1 0 45 33 A9 9 0 1 0 27 33 Z"/>
    <path d="M27 33 A9 9 0 1 0 45 33 A9 9 0 1 0 27 33 Z"/>
    <g data-part="hands">
    <path class="ko" d="M37.3 33 A1.3 1.3 0 0 1 34.7 33 L34.7 28.32 A1.3 1.3 0 0 1 37.3 28.32 Z"/>
    <path class="ko" d="M35.39 34.15 A1.3 1.3 0 0 1 36.61 31.85 L40.03 33.65 A1.3 1.3 0 0 1 38.81 35.95 Z"/>
    </g>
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
    <circle class="s ac" cx="36" cy="33" r="9"/>
    <g data-part="hands">
    <path d="M36 28.32 V33 L39.42 34.8"/>
    </g>
    </g>`,
  pen: { 0: "M14.8 40.96 L33.2 40.96", 1: [55.4, 6.5] },
  parts: { base: null, spot: "base", pin: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "boing", part: "pin" },
    { verb: "spin", part: "hands", pivot: [36, 33], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
