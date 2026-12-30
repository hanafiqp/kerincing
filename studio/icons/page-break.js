// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "page-break", label: "Page break", group: "Text & lists", story: "Page tears in two", color: "#FF8F4A", accent: "#4B5BD6",
  body: "paper", size: 0.7,
  glass: { front: ["top", "low"], back: ["dash"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="top">
    <path class="sh" d="M10 4 H38 A4 4 0 0 1 42 8 V16 H6 V8 A4 4 0 0 1 10 4 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V16 H6 V8 A4 4 0 0 1 10 4 Z" fill="#FF8F4A"/>
    </g>
    <g data-part="dash">
    <path class="sh" d="M5.2 21.4 H9.8 A2.2 2.2 0 0 1 12 23.6 V24.4 A2.2 2.2 0 0 1 9.8 26.6 H5.2 A2.2 2.2 0 0 1 3 24.4 V23.6 A2.2 2.2 0 0 1 5.2 21.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M5.2 21.4 H9.8 A2.2 2.2 0 0 1 12 23.6 V24.4 A2.2 2.2 0 0 1 9.8 26.6 H5.2 A2.2 2.2 0 0 1 3 24.4 V23.6 A2.2 2.2 0 0 1 5.2 21.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M21.6 21.4 H26.4 A2.2 2.2 0 0 1 28.6 23.6 V24.4 A2.2 2.2 0 0 1 26.4 26.6 H21.6 A2.2 2.2 0 0 1 19.4 24.4 V23.6 A2.2 2.2 0 0 1 21.6 21.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M21.6 21.4 H26.4 A2.2 2.2 0 0 1 28.6 23.6 V24.4 A2.2 2.2 0 0 1 26.4 26.6 H21.6 A2.2 2.2 0 0 1 19.4 24.4 V23.6 A2.2 2.2 0 0 1 21.6 21.4 Z" fill="#4B5BD6"/>
    <path class="sh" d="M38.2 21.4 H42.8 A2.2 2.2 0 0 1 45 23.6 V24.4 A2.2 2.2 0 0 1 42.8 26.6 H38.2 A2.2 2.2 0 0 1 36 24.4 V23.6 A2.2 2.2 0 0 1 38.2 21.4 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M38.2 21.4 H42.8 A2.2 2.2 0 0 1 45 23.6 V24.4 A2.2 2.2 0 0 1 42.8 26.6 H38.2 A2.2 2.2 0 0 1 36 24.4 V23.6 A2.2 2.2 0 0 1 38.2 21.4 Z" fill="#4B5BD6"/>
    </g>
    <g data-part="low">
    <path class="sh" d="M6 32 H42 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M6 32 H42 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="top">
    <path class="gap" d="M10 4 H38 A4 4 0 0 1 42 8 V16 H6 V8 A4 4 0 0 1 10 4 Z"/>
    <path d="M10 4 H38 A4 4 0 0 1 42 8 V16 H6 V8 A4 4 0 0 1 10 4 Z"/>
    </g>
    <g data-part="dash">
    <path class="gap" d="M5.2 21.4 H9.8 A2.2 2.2 0 0 1 12 23.6 V24.4 A2.2 2.2 0 0 1 9.8 26.6 H5.2 A2.2 2.2 0 0 1 3 24.4 V23.6 A2.2 2.2 0 0 1 5.2 21.4 Z"/>
    <path d="M5.2 21.4 H9.8 A2.2 2.2 0 0 1 12 23.6 V24.4 A2.2 2.2 0 0 1 9.8 26.6 H5.2 A2.2 2.2 0 0 1 3 24.4 V23.6 A2.2 2.2 0 0 1 5.2 21.4 Z"/>
    <path class="gap" d="M21.6 21.4 H26.4 A2.2 2.2 0 0 1 28.6 23.6 V24.4 A2.2 2.2 0 0 1 26.4 26.6 H21.6 A2.2 2.2 0 0 1 19.4 24.4 V23.6 A2.2 2.2 0 0 1 21.6 21.4 Z"/>
    <path d="M21.6 21.4 H26.4 A2.2 2.2 0 0 1 28.6 23.6 V24.4 A2.2 2.2 0 0 1 26.4 26.6 H21.6 A2.2 2.2 0 0 1 19.4 24.4 V23.6 A2.2 2.2 0 0 1 21.6 21.4 Z"/>
    <path class="gap" d="M38.2 21.4 H42.8 A2.2 2.2 0 0 1 45 23.6 V24.4 A2.2 2.2 0 0 1 42.8 26.6 H38.2 A2.2 2.2 0 0 1 36 24.4 V23.6 A2.2 2.2 0 0 1 38.2 21.4 Z"/>
    <path d="M38.2 21.4 H42.8 A2.2 2.2 0 0 1 45 23.6 V24.4 A2.2 2.2 0 0 1 42.8 26.6 H38.2 A2.2 2.2 0 0 1 36 24.4 V23.6 A2.2 2.2 0 0 1 38.2 21.4 Z"/>
    </g>
    <g data-part="low">
    <path class="gap" d="M6 32 H42 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 Z"/>
    <path d="M6 32 H42 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 Z"/>
    </g>`,
  line: `
    <g data-part="top">
    <path class="s" d="M10 4 H38 A4 4 0 0 1 42 8 V16 H6 V8 A4 4 0 0 1 10 4 Z"/>
    </g>
    <g data-part="dash">
    <path class="s ac" d="M5.2 21.4 H9.8 A2.2 2.2 0 0 1 12 23.6 V24.4 A2.2 2.2 0 0 1 9.8 26.6 H5.2 A2.2 2.2 0 0 1 3 24.4 V23.6 A2.2 2.2 0 0 1 5.2 21.4 Z"/>
    <path class="s ac" d="M21.6 21.4 H26.4 A2.2 2.2 0 0 1 28.6 23.6 V24.4 A2.2 2.2 0 0 1 26.4 26.6 H21.6 A2.2 2.2 0 0 1 19.4 24.4 V23.6 A2.2 2.2 0 0 1 21.6 21.4 Z"/>
    <path class="s ac" d="M38.2 21.4 H42.8 A2.2 2.2 0 0 1 45 23.6 V24.4 A2.2 2.2 0 0 1 42.8 26.6 H38.2 A2.2 2.2 0 0 1 36 24.4 V23.6 A2.2 2.2 0 0 1 38.2 21.4 Z"/>
    </g>
    <g data-part="low">
    <path class="s" d="M6 32 H42 V40 A4 4 0 0 1 38 44 H10 A4 4 0 0 1 6 40 Z"/>
    </g>`,
  pen: { 0: [20, 6.6], 4: [27.2, 6.6] },
  parts: { top: null, dash: null, low: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -2.4], hold: 120, sfx: "split" },
    { verb: "slide", part: "low", by: [0, 2.4], hold: 120, sfx: "none" },
  ],
};
