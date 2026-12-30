// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mail-open", label: "Mail open", group: "Mail", story: "Letter rises out of the envelope", color: "#4C8DFF", accent: "#FFC83D",
  body: "paper", size: 0.7,
  glass: { front: ["pocket"], back: ["hood", "note"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="hood">
    <path class="sh" d="M22.2 4.6 A3.2 3.2 0 0 1 25.8 4.6 L42.4 16.4 A3.8 3.8 0 0 1 44 19.6 V24 H4 V19.6 A3.8 3.8 0 0 1 5.6 16.4 Z" fill="#3c6ec9" transform="translate(0 0)"/>
    <path d="M22.2 4.6 A3.2 3.2 0 0 1 25.8 4.6 L42.4 16.4 A3.8 3.8 0 0 1 44 19.6 V24 H4 V19.6 A3.8 3.8 0 0 1 5.6 16.4 Z" fill="#3c6ec9"/>
    </g>
    <g data-part="note">
    <path class="sh" d="M13 11 H35 A2.4 2.4 0 0 1 37.4 13.4 V36 H10.6 V13.4 A2.4 2.4 0 0 1 13 11 Z" fill="#c1993a" transform="translate(0 1.6)"/>
    <path d="M13 11 H35 A2.4 2.4 0 0 1 37.4 13.4 V36 H10.6 V13.4 A2.4 2.4 0 0 1 13 11 Z" fill="#FFC83D"/>
    <path d="M17 17.6 H31 M17 23.4 H26" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>
    </g>
    <g data-part="pocket">
    <path class="sh" d="M4 19.8 L20.8 31.4 A5.6 5.6 0 0 0 27.2 31.4 L44 19.8 V39.6 A4 4 0 0 1 40 43.6 H8 A4 4 0 0 1 4 39.6 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M4 19.8 L20.8 31.4 A5.6 5.6 0 0 0 27.2 31.4 L44 19.8 V39.6 A4 4 0 0 1 40 43.6 H8 A4 4 0 0 1 4 39.6 Z" fill="#4C8DFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="hood">
    <path class="gap" d="M22.2 4.6 A3.2 3.2 0 0 1 25.8 4.6 L42.4 16.4 A3.8 3.8 0 0 1 44 19.6 V24 H4 V19.6 A3.8 3.8 0 0 1 5.6 16.4 Z"/>
    <path d="M22.2 4.6 A3.2 3.2 0 0 1 25.8 4.6 L42.4 16.4 A3.8 3.8 0 0 1 44 19.6 V24 H4 V19.6 A3.8 3.8 0 0 1 5.6 16.4 Z"/>
    </g>
    <g data-part="note">
    <path class="gap" d="M13 11 H35 A2.4 2.4 0 0 1 37.4 13.4 V36 H10.6 V13.4 A2.4 2.4 0 0 1 13 11 Z"/>
    <path d="M13 11 H35 A2.4 2.4 0 0 1 37.4 13.4 V36 H10.6 V13.4 A2.4 2.4 0 0 1 13 11 Z"/>
    <path class="ko" d="M17 19 A1.4 1.4 0 0 1 17 16.2 L31 16.2 A1.4 1.4 0 0 1 31 19 Z"/>
    <path class="ko" d="M17 24.6 A1.4 1.4 0 0 1 17 21.8 L26 21.8 A1.4 1.4 0 0 1 26 24.6 Z"/>
    </g>
    <g data-part="pocket">
    <path class="gap" d="M4 19.8 L20.8 31.4 A5.6 5.6 0 0 0 27.2 31.4 L44 19.8 V39.6 A4 4 0 0 1 40 43.6 H8 A4 4 0 0 1 4 39.6 Z"/>
    <path d="M4 19.8 L20.8 31.4 A5.6 5.6 0 0 0 27.2 31.4 L44 19.8 V39.6 A4 4 0 0 1 40 43.6 H8 A4 4 0 0 1 4 39.6 Z"/>
    </g>`,
  line: `
    <g data-part="hood">
    <path class="s" d="M22.2 4.6 A3.2 3.2 0 0 1 25.8 4.6 L42.4 16.4 A3.8 3.8 0 0 1 44 19.6 V24 H4 V19.6 A3.8 3.8 0 0 1 5.6 16.4 Z"/>
    </g>
    <g data-part="note">
    <path class="s lt" d="M13 11 H35 A2.4 2.4 0 0 1 37.4 13.4 V36 H10.6 V13.4 A2.4 2.4 0 0 1 13 11 Z"/>
    <path d="M17 17.6 H31 M17 23.4 H26"/>
    </g>
    <g data-part="pocket">
    <path class="s" d="M4 19.8 L20.8 31.4 A5.6 5.6 0 0 0 27.2 31.4 L44 19.8 V39.6 A4 4 0 0 1 40 43.6 H8 A4 4 0 0 1 4 39.6 Z"/>
    </g>`,
  pen: { 0: [0.2, 7], 3: [26, 7.4] },
  parts: { hood: null, note: null, pocket: null },
  motion: [
    { verb: "slide", part: "note", by: [0, -6], hold: 320, material: "paper" },
    { verb: "press", part: "pocket", depth: 1.2, delay: 520, sfx: "none" },
  ],
};
