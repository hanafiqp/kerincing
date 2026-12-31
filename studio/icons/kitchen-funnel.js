// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kitchen-funnel", label: "Kitchen funnel", group: "Play & wonders", story: "Not a drop beside", color: "#16B8C4", accent: "#FFBE2E",
  body: "plastic", size: 0.4,
  glass: { front: ["funnel"], back: ["drop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="funnel">
    <path class="sh" d="M3 10 H45 L29 27 V40 L19 45 V27 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3 10 H45 L29 27 V40 L19 45 V27 Z" fill="#16B8C4"/>
    <path class="sh" d="M5.6 5 H42.4 A3 3 0 0 1 45.4 8 V9 A3 3 0 0 1 42.4 12 H5.6 A3 3 0 0 1 2.6 9 V8 A3 3 0 0 1 5.6 5 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.6 5 H42.4 A3 3 0 0 1 45.4 8 V9 A3 3 0 0 1 42.4 12 H5.6 A3 3 0 0 1 2.6 9 V8 A3 3 0 0 1 5.6 5 Z" fill="#16B8C4"/>
    <path d="M15 17 L20 22" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drop">
    <path class="sh" d="M38 31 C42 36 42.6 41 38 41.6 C33.4 41 34 36 38 31 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 31 C42 36 42.6 41 38 41.6 C33.4 41 34 36 38 31 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="funnel">
    <path class="gap" d="M3 10 H45 L29 27 V40 L19 45 V27 Z"/>
    <path d="M3 10 H45 L29 27 V40 L19 45 V27 Z"/>
    <path class="gap" d="M5.6 5 H42.4 A3 3 0 0 1 45.4 8 V9 A3 3 0 0 1 42.4 12 H5.6 A3 3 0 0 1 2.6 9 V8 A3 3 0 0 1 5.6 5 Z"/>
    <path d="M5.6 5 H42.4 A3 3 0 0 1 45.4 8 V9 A3 3 0 0 1 42.4 12 H5.6 A3 3 0 0 1 2.6 9 V8 A3 3 0 0 1 5.6 5 Z"/>
    <path class="ko" d="M14.91 17.09 Q13.78 18.22 14.91 19.35 L17.65 22.09 Q18.78 23.22 19.91 22.09 L20.09 21.91 Q21.22 20.78 20.09 19.65 L17.35 16.91 Q16.22 15.78 15.09 16.91 Z"/>
    </g>
    <g data-part="drop">
    <path class="gap" d="M38 31 C42 36 42.6 41 38 41.6 C33.4 41 34 36 38 31 Z"/>
    <path d="M38 31 C42 36 42.6 41 38 41.6 C33.4 41 34 36 38 31 Z"/>
    </g>`,
  line: `
    <g data-part="funnel">
    <path class="s" d="M3 10 H45 L29 27 V40 L19 45 V27 Z"/>
    <path class="s" d="M5.6 5 H42.4 A3 3 0 0 1 45.4 8 V9 A3 3 0 0 1 42.4 12 H5.6 A3 3 0 0 1 2.6 9 V8 A3 3 0 0 1 5.6 5 Z"/>
    <path d="M15 17 L20 22"/>
    </g>
    <g data-part="drop">
    <path class="s ac" d="M38 31 C42 36 42.6 41 38 41.6 C33.4 41 34 36 38 31 Z"/>
    </g>`,
  pen: { 0: [54.2, 7.4], 1: "M44.1 8.5 L3.9 8.5" },
  parts: { funnel: null, drop: null },
  motion: [
    { verb: "press", part: "funnel", depth: 2, sfx: "drip" },
    { verb: "slide", part: "drop", by: [0, 3], hold: 50, sfx: "none" },
  ],
};
