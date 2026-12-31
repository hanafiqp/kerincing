// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "screen-record", label: "Screen record", group: "Plans & scans", story: "The red light is on", color: "#4C8DFF", accent: "#FF5263",
  body: "plastic", size: 1,
  glass: { front: ["screen"], back: ["foot"], top: ["dot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z" fill="#4C8DFF"/>
    <path d="M10 12 L15 12" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="dot">
    <path class="sh" d="M17.6 20 A6.4 6.4 0 1 0 30.4 20 A6.4 6.4 0 1 0 17.6 20 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M17.6 20 A6.4 6.4 0 1 0 30.4 20 A6.4 6.4 0 1 0 17.6 20 Z" fill="#FF5263"/>
    </g>
    <g data-part="foot">
    <path class="sh" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z" fill="#4C8DFF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    <path d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    <path class="ko" d="M10 12.14 Q10 13.94 11.8 13.94 L13.2 13.94 Q15 13.94 15 12.14 L15 11.86 Q15 10.06 13.2 10.06 L11.8 10.06 Q10 10.06 10 11.86 Z"/>
    </g>
    <g data-part="dot">
    <path class="gap" d="M17.6 20 A6.4 6.4 0 1 0 30.4 20 A6.4 6.4 0 1 0 17.6 20 Z"/>
    <path d="M17.6 20 A6.4 6.4 0 1 0 30.4 20 A6.4 6.4 0 1 0 17.6 20 Z"/>
    </g>
    <g data-part="foot">
    <path class="gap" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    <path d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M8 5 H40 A5 5 0 0 1 45 10 V30 A5 5 0 0 1 40 35 H8 A5 5 0 0 1 3 30 V10 A5 5 0 0 1 8 5 Z"/>
    <path d="M10 12 L15 12"/>
    </g>
    <g data-part="dot">
    <path class="s ac" d="M17.6 20 A6.4 6.4 0 1 0 30.4 20 A6.4 6.4 0 1 0 17.6 20 Z"/>
    </g>
    <g data-part="foot">
    <path class="s" d="M16.4 38.4 H31.6 A2.4 2.4 0 0 1 34 40.8 V41.4 A2.4 2.4 0 0 1 31.6 43.8 H16.4 A2.4 2.4 0 0 1 14 41.4 V40.8 A2.4 2.4 0 0 1 16.4 38.4 Z"/>
    </g>`,
  pen: { 0: [41.6, 7.4], 3: "M32.7 41.1 L15.3 41.1" },
  parts: { screen: null, dot: null, foot: null },
  motion: [
    { verb: "pop", part: "dot", scale: 1.2, sfx: "rec" },
  ],
};
