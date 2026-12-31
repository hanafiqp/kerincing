// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nachos", label: "Nachos", group: "Snacks & sweets", story: "Extra cheese", color: "#FFBE2E", accent: "#FF5263",
  body: "food", size: 0.3,
  glass: { front: ["chips"], back: ["tray"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="chips">
    <path class="sh" d="M14 4 L27 28 H3 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 4 L27 28 H3 Z" fill="#FFBE2E"/>
    <path class="sh" d="M34 6 L45 29 H22 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M34 6 L45 29 H22 Z" fill="#FFBE2E"/>
    <circle cx="13" cy="20" r="2" fill="#FF5263"/>
    <circle cx="35" cy="21" r="2" fill="#FF5263"/>
    </g>
    <g data-part="tray">
    <path class="sh" d="M3 25 C9 29 13 24 18 28 C23 32 27 25 32 28 C37 31 41 26 45 26 L41 41 A4 4 0 0 1 37 44 H11 A4 4 0 0 1 7 41 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3 25 C9 29 13 24 18 28 C23 32 27 25 32 28 C37 31 41 26 45 26 L41 41 A4 4 0 0 1 37 44 H11 A4 4 0 0 1 7 41 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="chips">
    <path class="gap" d="M14 4 L27 28 H3 Z"/>
    <path d="M14 4 L27 28 H3 Z"/>
    <path class="gap" d="M34 6 L45 29 H22 Z"/>
    <path d="M34 6 L45 29 H22 Z"/>
    <circle class="ko" cx="13" cy="20" r="2"/>
    <circle class="ko" cx="35" cy="21" r="2"/>
    </g>
    <g data-part="tray">
    <path class="gap" d="M3 25 C9 29 13 24 18 28 C23 32 27 25 32 28 C37 31 41 26 45 26 L41 41 A4 4 0 0 1 37 44 H11 A4 4 0 0 1 7 41 Z"/>
    <path d="M3 25 C9 29 13 24 18 28 C23 32 27 25 32 28 C37 31 41 26 45 26 L41 41 A4 4 0 0 1 37 44 H11 A4 4 0 0 1 7 41 Z"/>
    </g>`,
  line: `
    <g data-part="chips">
    <path class="s" d="M14 4 L27 28 H3 Z"/>
    <path class="s" d="M34 6 L45 29 H22 Z"/>
    <circle class="dot" cx="13" cy="20" r="1.7"/>
    <circle class="dot" cx="35" cy="21" r="1.7"/>
    </g>
    <g data-part="tray">
    <path class="s ac" d="M3 25 C9 29 13 24 18 28 C23 32 27 25 32 28 C37 31 41 26 45 26 L41 41 A4 4 0 0 1 37 44 H11 A4 4 0 0 1 7 41 Z"/>
    </g>`,
  pen: { 0: [7.4, 6.2], 4: [52.4, 7.4] },
  parts: { chips: null, tray: null },
  motion: [
    { verb: "slide", part: "chips", by: [0, -3], hold: 50, sfx: "crunch" },
  ],
};
