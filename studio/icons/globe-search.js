// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "globe-search", label: "Globe search", group: "Basic places & time", story: "Globe spins, lens looks round", color: "#1FB5BA", accent: "#FFC83D",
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
    <path class="sh" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z" fill="#FFC83D"/>
    <path class="sh" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z" fill="#FFC83D"/>
    <path d="M30.17 33 A3.83 3.83 0 1 0 37.83 33 A3.83 3.83 0 1 0 30.17 33 Z" fill="#fff"/>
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
    <path class="gap" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path class="gap" d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <path d="M27.4 33 A6.6 6.6 0 1 0 40.6 33 A6.6 6.6 0 1 0 27.4 33 Z"/>
    <path class="ko" d="M30.37 33 A3.63 3.63 0 1 0 37.63 33 A3.63 3.63 0 1 0 30.37 33 Z"/>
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
    <path class="s ac" d="M38.14 39.97 A2 2 0 0 1 40.97 37.14 L44.21 40.39 A2 2 0 0 1 41.39 43.21 Z"/>
    <circle class="s lt" cx="34" cy="33" r="6.6"/>
    </g>`,
  pen: { 2: [70.4, 6.2], 5: "M39.2 38.2 L43.15 42.15" },
  parts: { base: null, land: "base", mark: null },
  motion: [
    { verb: "spin", part: "land", pivot: [24, 20], turns: 1, dir: -1, duration: 600, sound: "whoosh", sfx: "touch" },
    { verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150 },
  ],
};
