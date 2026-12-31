// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mobile-chat", label: "Mobile chat", group: "Page layouts", story: "A bubble answers", color: "#16B8C4", accent: "#FFB52E",
  body: "ui", size: 0.6,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#16B8C4"/>
    <path d="M17 10 H26 A3 3 0 0 1 29 13 V15 A3 3 0 0 1 26 18 H17 A3 3 0 0 1 14 15 V13 A3 3 0 0 1 17 10 Z" fill="#cceff2"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M22 23 H31 A3 3 0 0 1 34 26 V28 A3 3 0 0 1 31 31 H22 A3 3 0 0 1 19 28 V26 A3 3 0 0 1 22 23 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M22 23 H31 A3 3 0 0 1 34 26 V28 A3 3 0 0 1 31 31 H22 A3 3 0 0 1 19 28 V26 A3 3 0 0 1 22 23 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="ko" d="M17 10 H26 A3 3 0 0 1 29 13 V15 A3 3 0 0 1 26 18 H17 A3 3 0 0 1 14 15 V13 A3 3 0 0 1 17 10 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M22 23 H31 A3 3 0 0 1 34 26 V28 A3 3 0 0 1 31 31 H22 A3 3 0 0 1 19 28 V26 A3 3 0 0 1 22 23 Z"/>
    <path d="M22 23 H31 A3 3 0 0 1 34 26 V28 A3 3 0 0 1 31 31 H22 A3 3 0 0 1 19 28 V26 A3 3 0 0 1 22 23 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="s lt" d="M17 10 H26 A3 3 0 0 1 29 13 V15 A3 3 0 0 1 26 18 H17 A3 3 0 0 1 14 15 V13 A3 3 0 0 1 17 10 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M22 23 H31 A3 3 0 0 1 34 26 V28 A3 3 0 0 1 31 31 H22 A3 3 0 0 1 19 28 V26 A3 3 0 0 1 22 23 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [-1.6, 0], hold: 50, sfx: "pop" },
  ],
};
