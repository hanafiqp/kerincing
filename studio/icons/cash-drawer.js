// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cash-drawer", label: "Cash drawer", group: "Stock & sales", story: "Ching", color: "#16B8C4", accent: "#2FC274",
  body: "plastic", size: 1,
  glass: { front: ["body", "tray"], back: [], top: ["notes"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="body">
    <path class="sh" d="M7 4 H41 A4 4 0 0 1 45 8 V15 A4 4 0 0 1 41 19 H7 A4 4 0 0 1 3 15 V8 A4 4 0 0 1 7 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V15 A4 4 0 0 1 41 19 H7 A4 4 0 0 1 3 15 V8 A4 4 0 0 1 7 4 Z" fill="#16B8C4"/>
    <path d="M10 11.5 L24 11.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="38" cy="11.5" r="2" fill="#fff"/>
    </g>
    <g data-part="tray">
    <path class="sh" d="M6 20 H42 L45 40 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 20 H42 L45 40 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="notes">
    <path class="sh" d="M11 24 H15 A2 2 0 0 1 17 26 V34 A2 2 0 0 1 15 36 H11 A2 2 0 0 1 9 34 V26 A2 2 0 0 1 11 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M11 24 H15 A2 2 0 0 1 17 26 V34 A2 2 0 0 1 15 36 H11 A2 2 0 0 1 9 34 V26 A2 2 0 0 1 11 24 Z" fill="#2FC274"/>
    <path class="sh" d="M22 24 H26 A2 2 0 0 1 28 26 V34 A2 2 0 0 1 26 36 H22 A2 2 0 0 1 20 34 V26 A2 2 0 0 1 22 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22 24 H26 A2 2 0 0 1 28 26 V34 A2 2 0 0 1 26 36 H22 A2 2 0 0 1 20 34 V26 A2 2 0 0 1 22 24 Z" fill="#2FC274"/>
    <path class="sh" d="M33 24 H37 A2 2 0 0 1 39 26 V34 A2 2 0 0 1 37 36 H33 A2 2 0 0 1 31 34 V26 A2 2 0 0 1 33 24 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M33 24 H37 A2 2 0 0 1 39 26 V34 A2 2 0 0 1 37 36 H33 A2 2 0 0 1 31 34 V26 A2 2 0 0 1 33 24 Z" fill="#2FC274"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="body">
    <path class="gap" d="M7 4 H41 A4 4 0 0 1 45 8 V15 A4 4 0 0 1 41 19 H7 A4 4 0 0 1 3 15 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M7 4 H41 A4 4 0 0 1 45 8 V15 A4 4 0 0 1 41 19 H7 A4 4 0 0 1 3 15 V8 A4 4 0 0 1 7 4 Z"/>
    <path class="ko" d="M10 11.63 Q10 13.23 11.6 13.23 L22.4 13.23 Q24 13.23 24 11.63 L24 11.37 Q24 9.77 22.4 9.77 L11.6 9.77 Q10 9.77 10 11.37 Z"/>
    <circle class="ko" cx="38" cy="11.5" r="2"/>
    </g>
    <g data-part="tray">
    <path class="gap" d="M6 20 H42 L45 40 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40 Z"/>
    <path d="M6 20 H42 L45 40 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40 Z"/>
    </g>
    <g data-part="notes">
    <path class="gap" d="M11 24 H15 A2 2 0 0 1 17 26 V34 A2 2 0 0 1 15 36 H11 A2 2 0 0 1 9 34 V26 A2 2 0 0 1 11 24 Z"/>
    <path d="M11 24 H15 A2 2 0 0 1 17 26 V34 A2 2 0 0 1 15 36 H11 A2 2 0 0 1 9 34 V26 A2 2 0 0 1 11 24 Z"/>
    <path class="gap" d="M22 24 H26 A2 2 0 0 1 28 26 V34 A2 2 0 0 1 26 36 H22 A2 2 0 0 1 20 34 V26 A2 2 0 0 1 22 24 Z"/>
    <path d="M22 24 H26 A2 2 0 0 1 28 26 V34 A2 2 0 0 1 26 36 H22 A2 2 0 0 1 20 34 V26 A2 2 0 0 1 22 24 Z"/>
    <path class="gap" d="M33 24 H37 A2 2 0 0 1 39 26 V34 A2 2 0 0 1 37 36 H33 A2 2 0 0 1 31 34 V26 A2 2 0 0 1 33 24 Z"/>
    <path d="M33 24 H37 A2 2 0 0 1 39 26 V34 A2 2 0 0 1 37 36 H33 A2 2 0 0 1 31 34 V26 A2 2 0 0 1 33 24 Z"/>
    </g>`,
  line: `
    <g data-part="body">
    <path class="s" d="M7 4 H41 A4 4 0 0 1 45 8 V15 A4 4 0 0 1 41 19 H7 A4 4 0 0 1 3 15 V8 A4 4 0 0 1 7 4 Z"/>
    <path d="M10 11.5 L24 11.5"/>
    <circle class="dot" cx="38" cy="11.5" r="1.7"/>
    </g>
    <g data-part="tray">
    <path class="s ac" d="M6 20 H42 L45 40 A4 4 0 0 1 41 44.6 H7 A4 4 0 0 1 3 40 Z"/>
    </g>
    <g data-part="notes">
    <path class="s ac" d="M11 24 H15 A2 2 0 0 1 17 26 V34 A2 2 0 0 1 15 36 H11 A2 2 0 0 1 9 34 V26 A2 2 0 0 1 11 24 Z"/>
    <path class="s ac" d="M22 24 H26 A2 2 0 0 1 28 26 V34 A2 2 0 0 1 26 36 H22 A2 2 0 0 1 20 34 V26 A2 2 0 0 1 22 24 Z"/>
    <path class="s ac" d="M33 24 H37 A2 2 0 0 1 39 26 V34 A2 2 0 0 1 37 36 H33 A2 2 0 0 1 31 34 V26 A2 2 0 0 1 33 24 Z"/>
    </g>`,
  pen: { 0: [24.8, 7.4], 3: [40.4, 7.4] },
  parts: { body: null, tray: null, notes: null },
  motion: [
    { verb: "slide", part: "tray", by: [0, 3], hold: 50, sfx: "charge" },
    { verb: "slide", part: "notes", by: [0, 3], hold: 50, sfx: "none" },
  ],
};
