// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "text-quote-block", label: "Text quote block", group: "Text & lists", story: "Pulls the quote in", color: "#8B6CFF", accent: "#FFB52E",
  body: "ui", size: 0.8,
  glass: { front: ["rows"], back: ["bar"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bar">
    <path class="sh" d="M6.8 6 H7.6 A2.8 2.8 0 0 1 10.4 8.8 V39.2 A2.8 2.8 0 0 1 7.6 42 H6.8 A2.8 2.8 0 0 1 4 39.2 V8.8 A2.8 2.8 0 0 1 6.8 6 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M6.8 6 H7.6 A2.8 2.8 0 0 1 10.4 8.8 V39.2 A2.8 2.8 0 0 1 7.6 42 H6.8 A2.8 2.8 0 0 1 4 39.2 V8.8 A2.8 2.8 0 0 1 6.8 6 Z" fill="#FFB52E"/>
    </g>
    <g data-part="rows">
    <path class="sh" d="M18.8 8 H41.2 A2.8 2.8 0 0 1 44 10.8 V11.6 A2.8 2.8 0 0 1 41.2 14.4 H18.8 A2.8 2.8 0 0 1 16 11.6 V10.8 A2.8 2.8 0 0 1 18.8 8 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M18.8 8 H41.2 A2.8 2.8 0 0 1 44 10.8 V11.6 A2.8 2.8 0 0 1 41.2 14.4 H18.8 A2.8 2.8 0 0 1 16 11.6 V10.8 A2.8 2.8 0 0 1 18.8 8 Z" fill="#8B6CFF"/>
    <path class="sh" d="M18.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H18.8 A2.8 2.8 0 0 1 16 24.4 V23.6 A2.8 2.8 0 0 1 18.8 20.8 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M18.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H18.8 A2.8 2.8 0 0 1 16 24.4 V23.6 A2.8 2.8 0 0 1 18.8 20.8 Z" fill="#8B6CFF"/>
    <path class="sh" d="M18.8 33.6 H30.2 A2.8 2.8 0 0 1 33 36.4 V37.2 A2.8 2.8 0 0 1 30.2 40 H18.8 A2.8 2.8 0 0 1 16 37.2 V36.4 A2.8 2.8 0 0 1 18.8 33.6 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M18.8 33.6 H30.2 A2.8 2.8 0 0 1 33 36.4 V37.2 A2.8 2.8 0 0 1 30.2 40 H18.8 A2.8 2.8 0 0 1 16 37.2 V36.4 A2.8 2.8 0 0 1 18.8 33.6 Z" fill="#8B6CFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bar">
    <path class="gap" d="M6.8 6 H7.6 A2.8 2.8 0 0 1 10.4 8.8 V39.2 A2.8 2.8 0 0 1 7.6 42 H6.8 A2.8 2.8 0 0 1 4 39.2 V8.8 A2.8 2.8 0 0 1 6.8 6 Z"/>
    <path d="M6.8 6 H7.6 A2.8 2.8 0 0 1 10.4 8.8 V39.2 A2.8 2.8 0 0 1 7.6 42 H6.8 A2.8 2.8 0 0 1 4 39.2 V8.8 A2.8 2.8 0 0 1 6.8 6 Z"/>
    </g>
    <g data-part="rows">
    <path class="gap" d="M18.8 8 H41.2 A2.8 2.8 0 0 1 44 10.8 V11.6 A2.8 2.8 0 0 1 41.2 14.4 H18.8 A2.8 2.8 0 0 1 16 11.6 V10.8 A2.8 2.8 0 0 1 18.8 8 Z"/>
    <path d="M18.8 8 H41.2 A2.8 2.8 0 0 1 44 10.8 V11.6 A2.8 2.8 0 0 1 41.2 14.4 H18.8 A2.8 2.8 0 0 1 16 11.6 V10.8 A2.8 2.8 0 0 1 18.8 8 Z"/>
    <path class="gap" d="M18.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H18.8 A2.8 2.8 0 0 1 16 24.4 V23.6 A2.8 2.8 0 0 1 18.8 20.8 Z"/>
    <path d="M18.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H18.8 A2.8 2.8 0 0 1 16 24.4 V23.6 A2.8 2.8 0 0 1 18.8 20.8 Z"/>
    <path class="gap" d="M18.8 33.6 H30.2 A2.8 2.8 0 0 1 33 36.4 V37.2 A2.8 2.8 0 0 1 30.2 40 H18.8 A2.8 2.8 0 0 1 16 37.2 V36.4 A2.8 2.8 0 0 1 18.8 33.6 Z"/>
    <path d="M18.8 33.6 H30.2 A2.8 2.8 0 0 1 33 36.4 V37.2 A2.8 2.8 0 0 1 30.2 40 H18.8 A2.8 2.8 0 0 1 16 37.2 V36.4 A2.8 2.8 0 0 1 18.8 33.6 Z"/>
    </g>`,
  line: `
    <g data-part="bar">
    <path class="s ac" d="M6.8 6 H7.6 A2.8 2.8 0 0 1 10.4 8.8 V39.2 A2.8 2.8 0 0 1 7.6 42 H6.8 A2.8 2.8 0 0 1 4 39.2 V8.8 A2.8 2.8 0 0 1 6.8 6 Z"/>
    </g>
    <g data-part="rows">
    <path class="s" d="M18.8 8 H41.2 A2.8 2.8 0 0 1 44 10.8 V11.6 A2.8 2.8 0 0 1 41.2 14.4 H18.8 A2.8 2.8 0 0 1 16 11.6 V10.8 A2.8 2.8 0 0 1 18.8 8 Z"/>
    <path class="s" d="M18.8 20.8 H41.2 A2.8 2.8 0 0 1 44 23.6 V24.4 A2.8 2.8 0 0 1 41.2 27.2 H18.8 A2.8 2.8 0 0 1 16 24.4 V23.6 A2.8 2.8 0 0 1 18.8 20.8 Z"/>
    <path class="s" d="M18.8 33.6 H30.2 A2.8 2.8 0 0 1 33 36.4 V37.2 A2.8 2.8 0 0 1 30.2 40 H18.8 A2.8 2.8 0 0 1 16 37.2 V36.4 A2.8 2.8 0 0 1 18.8 33.6 Z"/>
    </g>`,
  parts: { bar: null, rows: null },
  motion: [
    { verb: "slide", part: "rows", by: [3, 0], hold: 100, sfx: "bubble" },
  ],
};
