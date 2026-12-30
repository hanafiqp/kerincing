// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-sankey", label: "Chart sankey", group: "Charts", story: "Streams split and flow on", color: "#16B8C4", accent: "#FF5C93",
  body: "ui", size: 0.9,
  glass: { front: ["high"], back: ["low", "ends"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M9 25 C24 25 24 33.6 39 33.6 V43 C22 43 23 36.6 9 36.6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M9 25 C24 25 24 33.6 39 33.6 V43 C22 43 23 36.6 9 36.6 Z" fill="#FF5C93"/>
    </g>
    <g data-part="high">
    <path class="sh" d="M9 11 C24 11 24 5 39 5 V16.6 C24 16.6 24 25 9 25 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9 11 C24 11 24 5 39 5 V16.6 C24 16.6 24 25 9 25 Z" fill="#16B8C4"/>
    </g>
    <g data-part="ends">
    <path class="sh" d="M6 8.6 H8 A2.4 2.4 0 0 1 10.4 11 V36.8 A2.4 2.4 0 0 1 8 39.2 H6 A2.4 2.4 0 0 1 3.6 36.8 V11 A2.4 2.4 0 0 1 6 8.6 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M6 8.6 H8 A2.4 2.4 0 0 1 10.4 11 V36.8 A2.4 2.4 0 0 1 8 39.2 H6 A2.4 2.4 0 0 1 3.6 36.8 V11 A2.4 2.4 0 0 1 6 8.6 Z" fill="#4B5BD6"/>
    <path class="sh" d="M40 3 H42 A2.4 2.4 0 0 1 44.4 5.4 V16.2 A2.4 2.4 0 0 1 42 18.6 H40 A2.4 2.4 0 0 1 37.6 16.2 V5.4 A2.4 2.4 0 0 1 40 3 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40 3 H42 A2.4 2.4 0 0 1 44.4 5.4 V16.2 A2.4 2.4 0 0 1 42 18.6 H40 A2.4 2.4 0 0 1 37.6 16.2 V5.4 A2.4 2.4 0 0 1 40 3 Z" fill="#4B5BD6"/>
    <path class="sh" d="M40 31.4 H42 A2.4 2.4 0 0 1 44.4 33.8 V42.6 A2.4 2.4 0 0 1 42 45 H40 A2.4 2.4 0 0 1 37.6 42.6 V33.8 A2.4 2.4 0 0 1 40 31.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M40 31.4 H42 A2.4 2.4 0 0 1 44.4 33.8 V42.6 A2.4 2.4 0 0 1 42 45 H40 A2.4 2.4 0 0 1 37.6 42.6 V33.8 A2.4 2.4 0 0 1 40 31.4 Z" fill="#4B5BD6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M9 25 C24 25 24 33.6 39 33.6 V43 C22 43 23 36.6 9 36.6 Z"/>
    <path d="M9 25 C24 25 24 33.6 39 33.6 V43 C22 43 23 36.6 9 36.6 Z"/>
    </g>
    <g data-part="high">
    <path class="gap" d="M9 11 C24 11 24 5 39 5 V16.6 C24 16.6 24 25 9 25 Z"/>
    <path d="M9 11 C24 11 24 5 39 5 V16.6 C24 16.6 24 25 9 25 Z"/>
    </g>
    <g data-part="ends">
    <path class="gap" d="M6 8.6 H8 A2.4 2.4 0 0 1 10.4 11 V36.8 A2.4 2.4 0 0 1 8 39.2 H6 A2.4 2.4 0 0 1 3.6 36.8 V11 A2.4 2.4 0 0 1 6 8.6 Z"/>
    <path d="M6 8.6 H8 A2.4 2.4 0 0 1 10.4 11 V36.8 A2.4 2.4 0 0 1 8 39.2 H6 A2.4 2.4 0 0 1 3.6 36.8 V11 A2.4 2.4 0 0 1 6 8.6 Z"/>
    <path class="gap" d="M40 3 H42 A2.4 2.4 0 0 1 44.4 5.4 V16.2 A2.4 2.4 0 0 1 42 18.6 H40 A2.4 2.4 0 0 1 37.6 16.2 V5.4 A2.4 2.4 0 0 1 40 3 Z"/>
    <path d="M40 3 H42 A2.4 2.4 0 0 1 44.4 5.4 V16.2 A2.4 2.4 0 0 1 42 18.6 H40 A2.4 2.4 0 0 1 37.6 16.2 V5.4 A2.4 2.4 0 0 1 40 3 Z"/>
    <path class="gap" d="M40 31.4 H42 A2.4 2.4 0 0 1 44.4 33.8 V42.6 A2.4 2.4 0 0 1 42 45 H40 A2.4 2.4 0 0 1 37.6 42.6 V33.8 A2.4 2.4 0 0 1 40 31.4 Z"/>
    <path d="M40 31.4 H42 A2.4 2.4 0 0 1 44.4 33.8 V42.6 A2.4 2.4 0 0 1 42 45 H40 A2.4 2.4 0 0 1 37.6 42.6 V33.8 A2.4 2.4 0 0 1 40 31.4 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M9 25 C24 25 24 33.6 39 33.6 V43 C22 43 23 36.6 9 36.6 Z"/>
    </g>
    <g data-part="high">
    <path class="s" d="M9 11 C24 11 24 5 39 5 V16.6 C24 16.6 24 25 9 25 Z"/>
    </g>
    <g data-part="ends">
    <path class="s ac" d="M6 8.6 H8 A2.4 2.4 0 0 1 10.4 11 V36.8 A2.4 2.4 0 0 1 8 39.2 H6 A2.4 2.4 0 0 1 3.6 36.8 V11 A2.4 2.4 0 0 1 6 8.6 Z"/>
    <path class="s ac" d="M40 3 H42 A2.4 2.4 0 0 1 44.4 5.4 V16.2 A2.4 2.4 0 0 1 42 18.6 H40 A2.4 2.4 0 0 1 37.6 16.2 V5.4 A2.4 2.4 0 0 1 40 3 Z"/>
    <path class="s ac" d="M40 31.4 H42 A2.4 2.4 0 0 1 44.4 33.8 V42.6 A2.4 2.4 0 0 1 42 45 H40 A2.4 2.4 0 0 1 37.6 42.6 V33.8 A2.4 2.4 0 0 1 40 31.4 Z"/>
    </g>`,
  pen: { 0: [18.2, 6.2], 1: [15.8, 6.4] },
  parts: { low: null, high: null, ends: null },
  motion: [
    { verb: "slide", part: "high", by: [2, 0], hold: 50, sfx: "glide" },
    { verb: "slide", part: "low", by: [2, 0], hold: 50, sfx: "none", delay: 110 },
  ],
};
