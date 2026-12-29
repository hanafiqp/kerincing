// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "volume-minus", label: "Volume minus", group: "Basic devices", story: "Speaker thumps, minus slides", color: "#14B8A6", accent: "#FF8F4A",
  body: "ui", size: 1.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="speaker">
    <path class="sh" d="M4 19.6 Q4 17 6.6 17 L9.4 17 Q12 17 14.01 15.35 L20.99 9.65 Q23 8 23 10.6 L23 37.4 Q23 40 20.99 38.35 L14.01 32.65 Q12 31 9.4 31 L6.6 31 Q4 31 4 28.4 Z" fill="#0B8F80" transform="translate(0 1.6)"/>
    <path d="M4 19.6 Q4 17 6.6 17 L9.4 17 Q12 17 14.01 15.35 L20.99 9.65 Q23 8 23 10.6 L23 37.4 Q23 40 20.99 38.35 L14.01 32.65 Q12 31 9.4 31 L6.6 31 Q4 31 4 28.4 Z" fill="#14B8A6"/>
    <rect class="hl" x="6" y="19" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="wave1">
    <path class="sh" d="M30.99 15.73 A11.5 11.5 0 0 1 30.99 32.27 A2.5 2.5 0 0 1 27.52 28.68 A6.5 6.5 0 0 0 27.52 19.32 A2.5 2.5 0 0 1 30.99 15.73 Z" fill="#0B8F80" transform="translate(0 1.4)"/>
    <path d="M30.99 15.73 A11.5 11.5 0 0 1 30.99 32.27 A2.5 2.5 0 0 1 27.52 28.68 A6.5 6.5 0 0 0 27.52 19.32 A2.5 2.5 0 0 1 30.99 15.73 Z" fill="#14B8A6"/>
    </g>
    <g data-part="wave2">
    <path class="sh" d="M36.38 9.14 A20 20 0 0 1 36.38 38.86 A2.5 2.5 0 0 1 33.04 35.15 A15 15 0 0 0 33.04 12.85 A2.5 2.5 0 0 1 36.38 9.14 Z" fill="#0B8F80" transform="translate(0 1.4)"/>
    <path d="M36.38 9.14 A20 20 0 0 1 36.38 38.86 A2.5 2.5 0 0 1 33.04 35.15 A15 15 0 0 0 33.04 12.85 A2.5 2.5 0 0 1 36.38 9.14 Z" fill="#14B8A6"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF8F4A"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="speaker">
    <path d="M4 19.6 Q4 17 6.6 17 L9.4 17 Q12 17 14.01 15.35 L20.99 9.65 Q23 8 23 10.6 L23 37.4 Q23 40 20.99 38.35 L14.01 32.65 Q12 31 9.4 31 L6.6 31 Q4 31 4 28.4 Z"/>
    </g>
    <g data-part="wave1">
    <path d="M30.99 15.73 A11.5 11.5 0 0 1 30.99 32.27 A2.5 2.5 0 0 1 27.52 28.68 A6.5 6.5 0 0 0 27.52 19.32 A2.5 2.5 0 0 1 30.99 15.73 Z"/>
    </g>
    <g data-part="wave2">
    <path d="M36.38 9.14 A20 20 0 0 1 36.38 38.86 A2.5 2.5 0 0 1 33.04 35.15 A15 15 0 0 0 33.04 12.85 A2.5 2.5 0 0 1 36.38 9.14 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="speaker">
    <path class="s" d="M4 19.6 Q4 17 6.6 17 L9.4 17 Q12 17 14.01 15.35 L20.99 9.65 Q23 8 23 10.6 L23 37.4 Q23 40 20.99 38.35 L14.01 32.65 Q12 31 9.4 31 L6.6 31 Q4 31 4 28.4 Z"/>
    </g>
    <g data-part="wave1">
    <path class="s" d="M30.99 15.73 A11.5 11.5 0 0 1 30.99 32.27 A2.5 2.5 0 0 1 27.52 28.68 A6.5 6.5 0 0 0 27.52 19.32 A2.5 2.5 0 0 1 30.99 15.73 Z"/>
    </g>
    <g data-part="wave2">
    <path class="s" d="M36.38 9.14 A20 20 0 0 1 36.38 38.86 A2.5 2.5 0 0 1 33.04 35.15 A15 15 0 0 0 33.04 12.85 A2.5 2.5 0 0 1 36.38 9.14 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6"/>
    </g>`,
  parts: { base: null, speaker: "base", wave1: "base", wave2: "base", mark: null },
  motion: [
    { verb: "pop", scale: 1.08, sfx: "music", part: "base" },
    { verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150 },
  ],
};
