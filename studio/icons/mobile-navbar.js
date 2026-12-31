// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mobile-navbar", label: "Mobile navbar", group: "Page layouts", story: "Bottom bar answers a thumb", color: "#5B7CFF", accent: "#FFB52E",
  body: "ui", size: 0.6,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#5B7CFF"/>
    <path d="M16 8 H32 A2 2 0 0 1 34 10 V31 A2 2 0 0 1 32 33 H16 A2 2 0 0 1 14 31 V10 A2 2 0 0 1 16 8 Z" fill="#dbe2ff"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M14.3 38.4 A2.7 2.7 0 1 0 19.7 38.4 A2.7 2.7 0 1 0 14.3 38.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M14.3 38.4 A2.7 2.7 0 1 0 19.7 38.4 A2.7 2.7 0 1 0 14.3 38.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M21.3 38.4 A2.7 2.7 0 1 0 26.7 38.4 A2.7 2.7 0 1 0 21.3 38.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M21.3 38.4 A2.7 2.7 0 1 0 26.7 38.4 A2.7 2.7 0 1 0 21.3 38.4 Z" fill="#FFB52E"/>
    <path class="sh" d="M28.3 38.4 A2.7 2.7 0 1 0 33.7 38.4 A2.7 2.7 0 1 0 28.3 38.4 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M28.3 38.4 A2.7 2.7 0 1 0 33.7 38.4 A2.7 2.7 0 1 0 28.3 38.4 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="ko" d="M16 8 H32 A2 2 0 0 1 34 10 V31 A2 2 0 0 1 32 33 H16 A2 2 0 0 1 14 31 V10 A2 2 0 0 1 16 8 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M14.3 38.4 A2.7 2.7 0 1 0 19.7 38.4 A2.7 2.7 0 1 0 14.3 38.4 Z"/>
    <path d="M14.3 38.4 A2.7 2.7 0 1 0 19.7 38.4 A2.7 2.7 0 1 0 14.3 38.4 Z"/>
    <path class="gap" d="M21.3 38.4 A2.7 2.7 0 1 0 26.7 38.4 A2.7 2.7 0 1 0 21.3 38.4 Z"/>
    <path d="M21.3 38.4 A2.7 2.7 0 1 0 26.7 38.4 A2.7 2.7 0 1 0 21.3 38.4 Z"/>
    <path class="gap" d="M28.3 38.4 A2.7 2.7 0 1 0 33.7 38.4 A2.7 2.7 0 1 0 28.3 38.4 Z"/>
    <path d="M28.3 38.4 A2.7 2.7 0 1 0 33.7 38.4 A2.7 2.7 0 1 0 28.3 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="s lt" d="M16 8 H32 A2 2 0 0 1 34 10 V31 A2 2 0 0 1 32 33 H16 A2 2 0 0 1 14 31 V10 A2 2 0 0 1 16 8 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M14.3 38.4 A2.7 2.7 0 1 0 19.7 38.4 A2.7 2.7 0 1 0 14.3 38.4 Z"/>
    <path class="s ac" d="M21.3 38.4 A2.7 2.7 0 1 0 26.7 38.4 A2.7 2.7 0 1 0 21.3 38.4 Z"/>
    <path class="s ac" d="M28.3 38.4 A2.7 2.7 0 1 0 33.7 38.4 A2.7 2.7 0 1 0 28.3 38.4 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "pop", part: "main", scale: 1.14, sfx: "dots" },
  ],
};
