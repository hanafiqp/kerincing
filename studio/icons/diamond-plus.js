// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "diamond-plus", label: "Diamond plus", group: "Basic shopping", story: "Gem glints, plus spins in", color: "#22B8F0", accent: "#5B7CFF",
  body: "glass", size: 0.4,
  glass: { front: ["mark"], back: ["gem"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="gem">
    <path class="sh" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z" fill="#1d8dbe" transform="translate(0 1.6)"/>
    <path d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z" fill="#22B8F0"/>
    <path d="M3.6 19.2 A.8 .8 0 0 1 3.6 17.6 L44.4 17.6 A.8 .8 0 0 1 44.4 19.2 Z" fill="#fff" opacity=".6"/>
    <path d="M15.64 18.65 A.8 .8 0 0 1 17.16 18.15 L24.76 41.75 A.8 .8 0 0 1 23.24 42.25 Z" fill="#fff" opacity=".6"/>
    <path d="M30.84 18.15 A.8 .8 0 0 1 32.36 18.65 L24.76 42.25 A.8 .8 0 0 1 23.24 41.75 Z" fill="#fff" opacity=".6"/>
    <path d="M17.08 18.82 A.8 .8 0 0 1 15.72 17.98 L23.32 5.58 A.8 .8 0 0 1 24.68 6.42 Z" fill="#fff" opacity=".6"/>
    <path d="M32.28 17.98 A.8 .8 0 0 1 30.92 18.82 L23.32 6.42 A.8 .8 0 0 1 24.68 5.58 Z" fill="#fff" opacity=".6"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="gem">
    <path class="gap" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path class="ko" d="M3.6 19.35 A.95 .95 0 0 1 3.6 17.45 L44.4 17.45 A.95 .95 0 0 1 44.4 19.35 Z"/>
    <path class="ko" d="M15.5 18.69 A.95 .95 0 0 1 17.3 18.11 L24.9 41.71 A.95 .95 0 0 1 23.1 42.29 Z"/>
    <path class="ko" d="M30.7 18.11 A.95 .95 0 0 1 32.5 18.69 L24.9 42.29 A.95 .95 0 0 1 23.1 41.71 Z"/>
    <path class="ko" d="M17.21 18.9 A.95 .95 0 0 1 15.59 17.9 L23.19 5.5 A.95 .95 0 0 1 24.81 6.5 Z"/>
    <path class="ko" d="M32.41 17.9 A.95 .95 0 0 1 30.79 18.9 L23.19 6.5 A.95 .95 0 0 1 24.81 5.5 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
    </g>`,
  line: `
    <g data-part="gem">
    <path class="s" d="M10.55 8.11 Q12.6 5.4 16 5.4 L32 5.4 Q35.4 5.4 37.45 8.11 L43.35 15.89 Q45.4 18.6 43.21 21.2 L26.19 41.4 Q24 44 21.81 41.4 L4.79 21.2 Q2.6 18.6 4.65 15.89 Z"/>
    <path d="M3.6 18.4 L44.4 18.4 M16.4 18.4 L24 42 M31.6 18.4 L24 42 M16.4 18.4 L24 6 M31.6 18.4 L24 6"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [29, 7.4] },
  parts: { gem: null, mark: null },
  motion: [
    { verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "touch" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
