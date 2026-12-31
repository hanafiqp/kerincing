// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-download", label: "Shield download", group: "Locks & keys", story: "Shield takes a hit, arrow drops in", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M22.25 13.28 A1.75 1.75 0 0 1 25.75 13.28 L25.75 30.59 A1.75 1.75 0 0 1 22.25 30.59 Z" fill="#dfe6ff"/>
    <path d="M15.68 25.41 A1.75 1.75 0 0 1 18.11 22.9 L25.22 29.78 A1.75 1.75 0 0 1 22.78 32.29 Z" fill="#dfe6ff"/>
    <path d="M29.89 22.9 A1.75 1.75 0 0 1 32.32 25.41 L25.22 32.29 A1.75 1.75 0 0 1 22.78 29.78 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M22.25 13.28 A1.75 1.75 0 0 1 25.75 13.28 L25.75 30.59 A1.75 1.75 0 0 1 22.25 30.59 Z"/>
    <path class="ko" d="M15.68 25.41 A1.75 1.75 0 0 1 18.11 22.9 L25.22 29.78 A1.75 1.75 0 0 1 22.78 32.29 Z"/>
    <path class="ko" d="M29.89 22.9 A1.75 1.75 0 0 1 32.32 25.41 L25.22 32.29 A1.75 1.75 0 0 1 22.78 29.78 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path d="M24 13.28 L24 30.59 M16.9 24.15 L24 31.04 M31.1 24.15 L24 31.04"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "slide", part: "mark", by: [0, 4.5], hold: 80, sfx: "drop", delay: 150 },
  ],
};
