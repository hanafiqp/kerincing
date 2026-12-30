// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cookie", label: "Cookie", group: "Food", story: "Loses a crumb", color: "#D99A52", accent: "#B87432",
  body: "food", size: 0.3,
  glass: { front: ["cookie"], back: ["crumb"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cookie">
    <path class="sh" d="M24 4 A20 20 0 1 0 44 25 A6.6 6.6 0 0 1 35.6 19 A6.6 6.6 0 0 1 28 11 A6.6 6.6 0 0 1 24 4 Z" fill="#a57749" transform="translate(0 1.6)"/>
    <path d="M24 4 A20 20 0 1 0 44 25 A6.6 6.6 0 0 1 35.6 19 A6.6 6.6 0 0 1 28 11 A6.6 6.6 0 0 1 24 4 Z" fill="#D99A52"/>
    <circle cx="17" cy="17" r="2.6" fill="#8A5636"/>
    <circle cx="15" cy="28.4" r="2.4" fill="#8A5636"/>
    <circle cx="25" cy="25" r="2.6" fill="#8A5636"/>
    <circle cx="32.4" cy="32" r="2.6" fill="#8A5636"/>
    <circle cx="23" cy="36" r="2.2" fill="#8A5636"/>
    </g>
    <g data-part="crumb">
    <path class="sh" d="M33.6 9 A3.4 3.4 0 1 0 40.4 9 A3.4 3.4 0 1 0 33.6 9 Z" fill="#8c5b31" transform="translate(0 1.6)"/>
    <path d="M33.6 9 A3.4 3.4 0 1 0 40.4 9 A3.4 3.4 0 1 0 33.6 9 Z" fill="#B87432"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cookie">
    <path class="gap" d="M24 4 A20 20 0 1 0 44 25 A6.6 6.6 0 0 1 35.6 19 A6.6 6.6 0 0 1 28 11 A6.6 6.6 0 0 1 24 4 Z"/>
    <path d="M24 4 A20 20 0 1 0 44 25 A6.6 6.6 0 0 1 35.6 19 A6.6 6.6 0 0 1 28 11 A6.6 6.6 0 0 1 24 4 Z"/>
    <circle class="ko" cx="17" cy="17" r="2.6"/>
    <circle class="ko" cx="15" cy="28.4" r="2.4"/>
    <circle class="ko" cx="25" cy="25" r="2.6"/>
    <circle class="ko" cx="32.4" cy="32" r="2.6"/>
    <circle class="ko" cx="23" cy="36" r="2.2"/>
    </g>
    <g data-part="crumb">
    <path class="gap" d="M33.6 9 A3.4 3.4 0 1 0 40.4 9 A3.4 3.4 0 1 0 33.6 9 Z"/>
    <path d="M33.6 9 A3.4 3.4 0 1 0 40.4 9 A3.4 3.4 0 1 0 33.6 9 Z"/>
    </g>`,
  line: `
    <g data-part="cookie">
    <path class="s" d="M24 4 A20 20 0 1 0 44 25 A6.6 6.6 0 0 1 35.6 19 A6.6 6.6 0 0 1 28 11 A6.6 6.6 0 0 1 24 4 Z"/>
    <circle class="dot" cx="17" cy="17" r="2.21"/>
    <circle class="dot" cx="15" cy="28.4" r="2.04"/>
    <circle class="dot" cx="25" cy="25" r="2.21"/>
    <circle class="dot" cx="32.4" cy="32" r="2.21"/>
    <circle class="dot" cx="23" cy="36" r="1.87"/>
    </g>
    <g data-part="crumb">
    <path class="s ac" d="M33.6 9 A3.4 3.4 0 1 0 40.4 9 A3.4 3.4 0 1 0 33.6 9 Z"/>
    </g>`,
  pen: { 0: [83.6, 7.4] },
  parts: { cookie: null, crumb: null },
  motion: [
    { verb: "press", part: "cookie", depth: 2, sfx: "crunch" },
    { verb: "slide", part: "crumb", by: [2.4, 3], hold: 50, sfx: "none", delay: 60 },
  ],
};
