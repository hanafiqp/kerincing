// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "backspace", label: "Backspace", group: "Basics", story: "Knocks back one letter", color: "#FF8F4A",
  body: "plastic", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="key">
    <path class="sh" d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z" fill="#c16f43" transform="translate(0 1.6)"/>
    <path d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z" fill="#FF8F4A"/>
    <path d="M21.6 17.6 L34 30.4 M34 17.6 L21.6 30.4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="key">
    <path class="gap" d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z"/>
    <path d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z"/>
    <path class="ko" d="M21.11 17.27 Q19.8 18.51 21.03 19.82 L31.76 31.2 Q33 32.51 34.31 31.27 L34.89 30.73 Q36.2 29.49 34.97 28.18 L24.24 16.8 Q23 15.49 21.69 16.73 Z"/>
    <path class="ko" d="M34.31 16.73 Q33 15.49 31.76 16.8 L21.03 28.18 Q19.8 29.49 21.11 30.73 L21.69 31.27 Q23 32.51 24.24 31.2 L34.97 19.82 Q36.2 18.51 34.89 17.27 Z"/>
    </g>`,
  line: `
    <g data-part="key">
    <path class="s" d="M17.6 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H17.6 A5 5 0 0 1 13.8 38.2 L4.9 26.6 A4.2 4.2 0 0 1 4.9 21.4 L13.8 9.8 A5 5 0 0 1 17.6 8 Z"/>
    <path d="M21.6 17.6 L34 30.4 M34 17.6 L21.6 30.4"/>
    </g>`,
  pen: { 0: [30.8, 7.4] },
  parts: { key: null },
  motion: [
    { verb: "slide", part: "key", by: [-5, 0], hold: 30, sfx: "erase" },
  ],
};
