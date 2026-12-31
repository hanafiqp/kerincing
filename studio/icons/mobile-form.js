// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mobile-form", label: "Mobile form", group: "Page layouts", story: "Fill in and send", color: "#FF6FA5", accent: "#FFB52E",
  body: "ui", size: 0.6,
  glass: { front: ["frame"], back: [], top: ["main"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z" fill="#FF6FA5"/>
    <path d="M16 9 H32 A2 2 0 0 1 34 11 V14 A2 2 0 0 1 32 16 H16 A2 2 0 0 1 14 14 V11 A2 2 0 0 1 16 9 Z" fill="#ffdfeb"/>
    <path d="M16 20 H32 A2 2 0 0 1 34 22 V25 A2 2 0 0 1 32 27 H16 A2 2 0 0 1 14 25 V22 A2 2 0 0 1 16 20 Z" fill="#ffdfeb"/>
    </g>
    <g data-part="main">
    <path class="sh" d="M17 32 H31 A3 3 0 0 1 34 35 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V35 A3 3 0 0 1 17 32 Z" fill="#c18b2f" transform="translate(0 1.6)"/>
    <path d="M17 32 H31 A3 3 0 0 1 34 35 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V35 A3 3 0 0 1 17 32 Z" fill="#FFB52E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="ko" d="M16 9 H32 A2 2 0 0 1 34 11 V14 A2 2 0 0 1 32 16 H16 A2 2 0 0 1 14 14 V11 A2 2 0 0 1 16 9 Z"/>
    <path class="ko" d="M16 20 H32 A2 2 0 0 1 34 22 V25 A2 2 0 0 1 32 27 H16 A2 2 0 0 1 14 25 V22 A2 2 0 0 1 16 20 Z"/>
    </g>
    <g data-part="main">
    <path class="gap" d="M17 32 H31 A3 3 0 0 1 34 35 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V35 A3 3 0 0 1 17 32 Z"/>
    <path d="M17 32 H31 A3 3 0 0 1 34 35 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V35 A3 3 0 0 1 17 32 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M16 3 H32 A6 6 0 0 1 38 9 V39 A6 6 0 0 1 32 45 H16 A6 6 0 0 1 10 39 V9 A6 6 0 0 1 16 3 Z"/>
    <path class="s lt" d="M16 9 H32 A2 2 0 0 1 34 11 V14 A2 2 0 0 1 32 16 H16 A2 2 0 0 1 14 14 V11 A2 2 0 0 1 16 9 Z"/>
    <path class="s lt" d="M16 20 H32 A2 2 0 0 1 34 22 V25 A2 2 0 0 1 32 27 H16 A2 2 0 0 1 14 25 V22 A2 2 0 0 1 16 20 Z"/>
    </g>
    <g data-part="main">
    <path class="s ac" d="M17 32 H31 A3 3 0 0 1 34 35 V36 A3 3 0 0 1 31 39 H17 A3 3 0 0 1 14 36 V35 A3 3 0 0 1 17 32 Z"/>
    </g>`,
  pen: { 0: [27.2, 7.4] },
  parts: { frame: null, main: null },
  motion: [
    { verb: "slide", part: "main", by: [0, 1.4], hold: 50, sfx: "key" },
  ],
};
