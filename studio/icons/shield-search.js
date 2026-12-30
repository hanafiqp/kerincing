// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-search", label: "Shield search", group: "Access", story: "Shield takes a hit, lens looks round", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M27.27 28.56 A1.9 1.9 0 0 1 29.96 25.87 L35.24 31.16 A1.9 1.9 0 0 1 32.56 33.84 Z" fill="#dfe6ff"/>
    <path d="M14.4 20.8 A7.8 7.8 0 1 0 30 20.8 A7.8 7.8 0 1 0 14.4 20.8 Z" fill="#dfe6ff"/>
    <path d="M17.68 20.8 A4.52 4.52 0 1 0 26.72 20.8 A4.52 4.52 0 1 0 17.68 20.8 Z" fill="#6C8CFF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.27 28.56 A1.9 1.9 0 0 1 29.96 25.87 L35.24 31.16 A1.9 1.9 0 0 1 32.56 33.84 Z"/>
    <path class="ko" d="M14.4 20.8 A7.8 7.8 0 1 0 30 20.8 A7.8 7.8 0 1 0 14.4 20.8 Z"/>
    <path d="M17.91 20.8 A4.29 4.29 0 1 0 26.49 20.8 A4.29 4.29 0 1 0 17.91 20.8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path d="M27.82 26.42 L33.9 32.5"/>
    <circle class="s lt" cx="22.2" cy="20.8" r="7.8"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
