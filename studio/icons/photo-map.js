// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "photo-map", label: "Photo map", group: "Trips", story: "Where each photo was", color: "#4A90FF", accent: "#FF5263",
  body: "paper", size: 0.2,
  glass: { front: ["pin"], back: ["photo"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="photo">
    <path class="sh" d="M8.4 4 H31.6 A4.4 4.4 0 0 1 36 8.4 V27.6 A4.4 4.4 0 0 1 31.6 32 H8.4 A4.4 4.4 0 0 1 4 27.6 V8.4 A4.4 4.4 0 0 1 8.4 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M8.4 4 H31.6 A4.4 4.4 0 0 1 36 8.4 V27.6 A4.4 4.4 0 0 1 31.6 32 H8.4 A4.4 4.4 0 0 1 4 27.6 V8.4 A4.4 4.4 0 0 1 8.4 4 Z" fill="#4A90FF"/>
    <path d="M8 27 L16 17 L22 23 L26 19 L32 27 Z" fill="#d7e7ff"/>
    <circle cx="13" cy="12" r="2.6" fill="#fff"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M34 21 A9 9 0 0 1 43 30 C43 36.6 38.2 40.2 34 45 C29.8 40.2 25 36.6 25 30 A9 9 0 0 1 34 21 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M34 21 A9 9 0 0 1 43 30 C43 36.6 38.2 40.2 34 45 C29.8 40.2 25 36.6 25 30 A9 9 0 0 1 34 21 Z" fill="#FF5263"/>
    <circle cx="34" cy="29.6" r="3.4" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="photo">
    <path class="gap" d="M8.4 4 H31.6 A4.4 4.4 0 0 1 36 8.4 V27.6 A4.4 4.4 0 0 1 31.6 32 H8.4 A4.4 4.4 0 0 1 4 27.6 V8.4 A4.4 4.4 0 0 1 8.4 4 Z"/>
    <path d="M8.4 4 H31.6 A4.4 4.4 0 0 1 36 8.4 V27.6 A4.4 4.4 0 0 1 31.6 32 H8.4 A4.4 4.4 0 0 1 4 27.6 V8.4 A4.4 4.4 0 0 1 8.4 4 Z"/>
    <path class="ko" d="M8 27 L16 17 L22 23 L26 19 L32 27 Z"/>
    <circle class="ko" cx="13" cy="12" r="2.6"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M34 21 A9 9 0 0 1 43 30 C43 36.6 38.2 40.2 34 45 C29.8 40.2 25 36.6 25 30 A9 9 0 0 1 34 21 Z"/>
    <path d="M34 21 A9 9 0 0 1 43 30 C43 36.6 38.2 40.2 34 45 C29.8 40.2 25 36.6 25 30 A9 9 0 0 1 34 21 Z"/>
    <circle class="ko" cx="34" cy="29.6" r="3.4"/>
    </g>`,
  line: `
    <g data-part="photo">
    <path class="s" d="M8.4 4 H31.6 A4.4 4.4 0 0 1 36 8.4 V27.6 A4.4 4.4 0 0 1 31.6 32 H8.4 A4.4 4.4 0 0 1 4 27.6 V8.4 A4.4 4.4 0 0 1 8.4 4 Z"/>
    <path class="s lt" d="M8 27 L16 17 L22 23 L26 19 L32 27 Z"/>
    <circle class="dot" cx="13" cy="12" r="2.21"/>
    </g>
    <g data-part="pin">
    <path class="s ac" d="M34 21 A9 9 0 0 1 43 30 C43 36.6 38.2 40.2 34 45 C29.8 40.2 25 36.6 25 30 A9 9 0 0 1 34 21 Z"/>
    <circle class="dot" cx="34" cy="29.6" r="2.89"/>
    </g>`,
  pen: { 0: [27.8, 7.4], 3: [10.4, 6.2] },
  parts: { photo: null, pin: null },
  motion: [
    { verb: "slide", part: "photo", by: [0, -2.6], hold: 50, sfx: "shutter" },
    { verb: "slide", part: "pin", by: [0, -3], hold: 50, sfx: "none", delay: 120 },
  ],
};
