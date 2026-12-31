// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "globe-code", label: "Globe code", group: "World & web", story: "Globe spins, brackets type", color: "#1FB5BA", accent: "#B98CFF",
  body: "metal", size: 1.2,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M18.2 4 A17 17 0 0 0 24 37" fill="none" stroke="#7A5A3E" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="22.5" y="36" width="3" height="5" fill="#7A5A3E"/>
    <rect class="sh" x="14" y="41.5" width="20" height="3" rx="1.5" fill="#5A3F2A"/>
    <rect x="14" y="40" width="20" height="3.5" rx="1.75" fill="#7A5A3E"/>
    <circle class="sh" cx="24" cy="21.5" r="13" fill="#13898D"/>
    <circle cx="24" cy="20" r="13" fill="#1FB5BA"/>
    <g class="dt" fill="none" stroke="#C4F1F2" stroke-opacity=".45" stroke-width="1.6">
    <path d="M11.5 16.5 Q24 19.5 36.5 16.5"/>
    <path d="M11.5 24 Q24 27 36.5 24"/>
    </g>
    <g data-part="land">
    <path d="M17 13.5 C19.5 11.5 24 12 25.5 14.5 C27 17 24 18 23.5 20.5 C23 23.5 19.5 25 17.5 23 C15.5 21 14.5 15.5 17 13.5 Z" fill="#8FD96B"/>
    <path d="M27.5 22.5 C30 21 33 22.5 32.8 25.5 C32.6 28.5 30.5 30.5 28 29.8 C25.6 29.2 25 24 27.5 22.5 Z" fill="#8FD96B"/>
    </g>
    <path class="hl" d="M15 14 A11 11 0 0 1 20 9.6" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#B98CFF"/>
    <path d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z" fill="#fff"/>
    <path d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z" fill="#fff"/>
    <path d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z" fill="#fff"/>
    <path d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M17.78 2.9 A18.2 18.2 0 0 0 24 38.2 L24 35.8 A15.8 15.8 0 0 1 18.6 5.15 Z"/>
    <rect x="22.5" y="36" width="3" height="5"/>
    <rect x="14" y="40" width="20" height="3.5" rx="1.75"/>
    <circle cx="24" cy="20" r="13"/>
    <g data-part="land">
    <path class="ko" d="M17 13.5 C19.5 11.5 24 12 25.5 14.5 C27 17 24 18 23.5 20.5 C23 23.5 19.5 25 17.5 23 C15.5 21 14.5 15.5 17 13.5 Z"/>
    <path class="ko" d="M27.5 22.5 C30 21 33 22.5 32.8 25.5 C32.6 28.5 30.5 30.5 28 29.8 C25.6 29.2 25 24 27.5 22.5 Z" transform="translate(1 0)"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M32.66 30.69 A1.45 1.45 0 0 1 34.74 32.71 L31.94 35.61 A1.45 1.45 0 0 1 29.86 33.59 Z"/>
    <path class="ko" d="M29.86 35.61 A1.45 1.45 0 0 1 31.94 33.59 L34.74 36.49 A1.45 1.45 0 0 1 32.66 38.51 Z"/>
    <path class="ko" d="M36.46 32.71 A1.45 1.45 0 0 1 38.54 30.69 L41.34 33.59 A1.45 1.45 0 0 1 39.26 35.61 Z"/>
    <path class="ko" d="M39.26 33.59 A1.45 1.45 0 0 1 41.34 35.61 L38.54 38.51 A1.45 1.45 0 0 1 36.46 36.49 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path d="M18.2 4 A17 17 0 0 0 24 37 V40.5"/>
    <path d="M15 41.75 H33"/>
    <circle class="s" cx="24" cy="20" r="13"/>
    <g data-part="land">
    <path class="s lt" d="M17 13.5 C19.5 11.5 24 12 25.5 14.5 C27 17 24 18 23.5 20.5 C23 23.5 19.5 25 17.5 23 C15.5 21 14.5 15.5 17 13.5 Z"/>
    <path class="s lt" d="M27.5 22.5 C30 21 33 22.5 32.8 25.5 C32.6 28.5 30.5 30.5 28 29.8 C25.6 29.2 25 24 27.5 22.5 Z" transform="translate(1 0)"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M33.7 31.7 L30.9 34.6 L33.7 37.5 M37.5 31.7 L40.3 34.6 L37.5 37.5"/>
    </g>`,
  pen: { 2: [70.4, 6.2], 5: [46.4, 6.2] },
  parts: { base: null, land: "base", mark: null },
  motion: [
    { verb: "spin", part: "land", pivot: [24, 20], turns: 1, dir: -1, duration: 600, sound: "whoosh" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
