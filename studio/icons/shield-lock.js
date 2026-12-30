// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-lock", label: "Shield lock", group: "Access", story: "Shield takes a hit, lock snaps", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M17.16 26.47 V18.21 A6.84 6.84 0 0 1 30.84 18.21 V26.47 H27.23 V18.21 A3.23 3.23 0 0 0 20.77 18.21 V26.47 Z" fill="#dfe6ff"/>
    </g>
    <path d="M18.32 20.54 H29.68 A3.35 3.35 0 0 1 33.03 23.89 V30.6 A3.35 3.35 0 0 1 29.68 33.95 H18.32 A3.35 3.35 0 0 1 14.97 30.6 V23.89 A3.35 3.35 0 0 1 18.32 20.54 Z" fill="#dfe6ff"/>
    <path d="M21.94 27.12 A2.06 2.06 0 1 0 26.06 27.12 A2.06 2.06 0 1 0 21.94 27.12 Z" fill="#6C8CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path class="ko" d="M17.16 26.47 V18.21 A6.84 6.84 0 0 1 30.84 18.21 V26.47 H27.23 V18.21 A3.23 3.23 0 0 0 20.77 18.21 V26.47 Z"/>
    </g>
    <path class="ko" d="M18.32 20.54 H29.68 A3.35 3.35 0 0 1 33.03 23.89 V30.6 A3.35 3.35 0 0 1 29.68 33.95 H18.32 A3.35 3.35 0 0 1 14.97 30.6 V23.89 A3.35 3.35 0 0 1 18.32 20.54 Z"/>
    <path d="M21.81 27.12 A2.19 2.19 0 1 0 26.19 27.12 A2.19 2.19 0 1 0 21.81 27.12 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <g data-part="shackle">
    <path d="M18.84 22.6 V18.21 A5.16 5.16 0 0 1 29.16 18.21 V22.6"/>
    </g>
    <path class="s lt" d="M18.32 20.54 H29.68 A3.35 3.35 0 0 1 33.03 23.89 V30.6 A3.35 3.35 0 0 1 29.68 33.95 H18.32 A3.35 3.35 0 0 1 14.97 30.6 V23.89 A3.35 3.35 0 0 1 18.32 20.54 Z"/>
    <circle class="dot" cx="24" cy="27.12" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield", shackle: "mark" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "slide", part: "shackle", by: [0, -3.87], hold: 320, sfx: "latch", delay: 150 },
  ],
};
