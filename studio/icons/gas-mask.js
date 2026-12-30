// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gas-mask", label: "Gas mask", group: "Signs & safety", story: "Breathes through the filter", color: "#5D7F5A", accent: "#7C8DB5",
  body: "rubber", size: 1,
  glass: { front: ["mask"], back: ["filters"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="filters">
    <path class="sh" d="M3.4 34 A7.6 7.6 0 1 0 18.6 34 A7.6 7.6 0 1 0 3.4 34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M3.4 34 A7.6 7.6 0 1 0 18.6 34 A7.6 7.6 0 1 0 3.4 34 Z" fill="#7C8DB5"/>
    <path class="sh" d="M29.4 34 A7.6 7.6 0 1 0 44.6 34 A7.6 7.6 0 1 0 29.4 34 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M29.4 34 A7.6 7.6 0 1 0 44.6 34 A7.6 7.6 0 1 0 29.4 34 Z" fill="#7C8DB5"/>
    <circle cx="11" cy="34" r="2.4" fill="#fff"/>
    <circle cx="37" cy="34" r="2.4" fill="#fff"/>
    </g>
    <g data-part="mask">
    <path class="sh" d="M24 3.6 C35 3.6 40 11 40 19 C40 27 36 31 32 34 C31 40 28 43.6 24 43.6 C20 43.6 17 40 16 34 C12 31 8 27 8 19 C8 11 13 3.6 24 3.6 Z" fill="#49634f" transform="translate(0 1.6)"/>
    <path d="M24 3.6 C35 3.6 40 11 40 19 C40 27 36 31 32 34 C31 40 28 43.6 24 43.6 C20 43.6 17 40 16 34 C12 31 8 27 8 19 C8 11 13 3.6 24 3.6 Z" fill="#5D7F5A"/>
    <path d="M11 18 A5.4 5.4 0 1 0 21.8 18 A5.4 5.4 0 1 0 11 18 Z" fill="#dbe3db"/>
    <path d="M26.2 18 A5.4 5.4 0 1 0 37 18 A5.4 5.4 0 1 0 26.2 18 Z" fill="#dbe3db"/>
    <path d="M21 33 L27 33 M21 37.6 L27 37.6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="filters">
    <path class="gap" d="M3.4 34 A7.6 7.6 0 1 0 18.6 34 A7.6 7.6 0 1 0 3.4 34 Z"/>
    <path d="M3.4 34 A7.6 7.6 0 1 0 18.6 34 A7.6 7.6 0 1 0 3.4 34 Z"/>
    <path class="gap" d="M29.4 34 A7.6 7.6 0 1 0 44.6 34 A7.6 7.6 0 1 0 29.4 34 Z"/>
    <path d="M29.4 34 A7.6 7.6 0 1 0 44.6 34 A7.6 7.6 0 1 0 29.4 34 Z"/>
    <circle class="ko" cx="11" cy="34" r="2.4"/>
    <circle class="ko" cx="37" cy="34" r="2.4"/>
    </g>
    <g data-part="mask">
    <path class="gap" d="M24 3.6 C35 3.6 40 11 40 19 C40 27 36 31 32 34 C31 40 28 43.6 24 43.6 C20 43.6 17 40 16 34 C12 31 8 27 8 19 C8 11 13 3.6 24 3.6 Z"/>
    <path d="M24 3.6 C35 3.6 40 11 40 19 C40 27 36 31 32 34 C31 40 28 43.6 24 43.6 C20 43.6 17 40 16 34 C12 31 8 27 8 19 C8 11 13 3.6 24 3.6 Z"/>
    <path class="ko" d="M11 18 A5.4 5.4 0 1 0 21.8 18 A5.4 5.4 0 1 0 11 18 Z"/>
    <path class="ko" d="M26.2 18 A5.4 5.4 0 1 0 37 18 A5.4 5.4 0 1 0 26.2 18 Z"/>
    <path class="ko" d="M21 33.1 Q21 34.4 22.3 34.4 L25.7 34.4 Q27 34.4 27 33.1 L27 32.9 Q27 31.6 25.7 31.6 L22.3 31.6 Q21 31.6 21 32.9 Z"/>
    <path class="ko" d="M21 37.7 Q21 39 22.3 39 L25.7 39 Q27 39 27 37.7 L27 37.5 Q27 36.2 25.7 36.2 L22.3 36.2 Q21 36.2 21 37.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="filters">
    <path class="s ac" d="M3.4 34 A7.6 7.6 0 1 0 18.6 34 A7.6 7.6 0 1 0 3.4 34 Z"/>
    <path class="s ac" d="M29.4 34 A7.6 7.6 0 1 0 44.6 34 A7.6 7.6 0 1 0 29.4 34 Z"/>
    <circle class="dot" cx="11" cy="34" r="2.04"/>
    <circle class="dot" cx="37" cy="34" r="2.04"/>
    </g>
    <g data-part="mask">
    <path class="s" d="M24 3.6 C35 3.6 40 11 40 19 C40 27 36 31 32 34 C31 40 28 43.6 24 43.6 C20 43.6 17 40 16 34 C12 31 8 27 8 19 C8 11 13 3.6 24 3.6 Z"/>
    <path class="s lt" d="M11 18 A5.4 5.4 0 1 0 21.8 18 A5.4 5.4 0 1 0 11 18 Z"/>
    <path class="s lt" d="M26.2 18 A5.4 5.4 0 1 0 37 18 A5.4 5.4 0 1 0 26.2 18 Z"/>
    <path d="M21 33 L27 33 M21 37.6 L27 37.6"/>
    </g>
    </g>`,
  pen: { 4: [3.2, 7.4] },
  parts: { all: null, filters: "all", mask: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "steam" },
  ],
};
