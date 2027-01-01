// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "filter-chip", label: "Filter chip", group: "UI parts", story: "Only the red ones", color: "#FF5263", accent: "#7C8DB5",
  body: "ui", size: 0.5,
  glass: { front: ["chip"], back: ["rest"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="chip">
    <path class="sh" d="M10.6 4 H37.4 A8 8 0 0 1 45.4 12 V13 A8 8 0 0 1 37.4 21 H10.6 A8 8 0 0 1 2.6 13 V12 A8 8 0 0 1 10.6 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10.6 4 H37.4 A8 8 0 0 1 45.4 12 V13 A8 8 0 0 1 37.4 21 H10.6 A8 8 0 0 1 2.6 13 V12 A8 8 0 0 1 10.6 4 Z" fill="#FF5263"/>
    <path d="M11 12.5 L25 12.5 M33.4 9.9 L38.6 15.1 M38.6 9.9 L33.4 15.1" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="rest">
    <path class="sh" d="M10.2 27 H19 A7.6 7.6 0 0 1 26.6 34.6 V35.4 A7.6 7.6 0 0 1 19 43 H10.2 A7.6 7.6 0 0 1 2.6 35.4 V34.6 A7.6 7.6 0 0 1 10.2 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M10.2 27 H19 A7.6 7.6 0 0 1 26.6 34.6 V35.4 A7.6 7.6 0 0 1 19 43 H10.2 A7.6 7.6 0 0 1 2.6 35.4 V34.6 A7.6 7.6 0 0 1 10.2 27 Z" fill="#7C8DB5"/>
    <path class="sh" d="M37.6 27 H37.8 A7.6 7.6 0 0 1 45.4 34.6 V35.4 A7.6 7.6 0 0 1 37.8 43 H37.6 A7.6 7.6 0 0 1 30 35.4 V34.6 A7.6 7.6 0 0 1 37.6 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M37.6 27 H37.8 A7.6 7.6 0 0 1 45.4 34.6 V35.4 A7.6 7.6 0 0 1 37.8 43 H37.6 A7.6 7.6 0 0 1 30 35.4 V34.6 A7.6 7.6 0 0 1 37.6 27 Z" fill="#7C8DB5"/>
    <path d="M10.6 35 L18.6 35" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="chip">
    <path class="gap" d="M10.6 4 H37.4 A8 8 0 0 1 45.4 12 V13 A8 8 0 0 1 37.4 21 H10.6 A8 8 0 0 1 2.6 13 V12 A8 8 0 0 1 10.6 4 Z"/>
    <path d="M10.6 4 H37.4 A8 8 0 0 1 45.4 12 V13 A8 8 0 0 1 37.4 21 H10.6 A8 8 0 0 1 2.6 13 V12 A8 8 0 0 1 10.6 4 Z"/>
    <path class="ko" d="M11 12.63 Q11 14.23 12.6 14.23 L23.4 14.23 Q25 14.23 25 12.63 L25 12.37 Q25 10.77 23.4 10.77 L12.6 10.77 Q11 10.77 11 12.37 Z"/>
    <path class="ko" d="M33.31 9.99 Q32.18 11.12 33.31 12.25 L36.25 15.19 Q37.38 16.32 38.51 15.19 L38.69 15.01 Q39.82 13.88 38.69 12.75 L35.75 9.81 Q34.62 8.68 33.49 9.81 Z"/>
    <path class="ko" d="M38.51 9.81 Q37.38 8.68 36.25 9.81 L33.31 12.75 Q32.18 13.88 33.31 15.01 L33.49 15.19 Q34.62 16.32 35.75 15.19 L38.69 12.25 Q39.82 11.12 38.69 9.99 Z"/>
    </g>
    <g data-part="rest">
    <path class="gap" d="M10.2 27 H19 A7.6 7.6 0 0 1 26.6 34.6 V35.4 A7.6 7.6 0 0 1 19 43 H10.2 A7.6 7.6 0 0 1 2.6 35.4 V34.6 A7.6 7.6 0 0 1 10.2 27 Z"/>
    <path d="M10.2 27 H19 A7.6 7.6 0 0 1 26.6 34.6 V35.4 A7.6 7.6 0 0 1 19 43 H10.2 A7.6 7.6 0 0 1 2.6 35.4 V34.6 A7.6 7.6 0 0 1 10.2 27 Z"/>
    <path class="gap" d="M37.6 27 H37.8 A7.6 7.6 0 0 1 45.4 34.6 V35.4 A7.6 7.6 0 0 1 37.8 43 H37.6 A7.6 7.6 0 0 1 30 35.4 V34.6 A7.6 7.6 0 0 1 37.6 27 Z"/>
    <path d="M37.6 27 H37.8 A7.6 7.6 0 0 1 45.4 34.6 V35.4 A7.6 7.6 0 0 1 37.8 43 H37.6 A7.6 7.6 0 0 1 30 35.4 V34.6 A7.6 7.6 0 0 1 37.6 27 Z"/>
    <path class="ko" d="M10.6 35.13 Q10.6 36.73 12.2 36.73 L17 36.73 Q18.6 36.73 18.6 35.13 L18.6 34.87 Q18.6 33.27 17 33.27 L12.2 33.27 Q10.6 33.27 10.6 34.87 Z"/>
    </g>`,
  line: `
    <g data-part="chip">
    <path class="s" d="M10.6 4 H37.4 A8 8 0 0 1 45.4 12 V13 A8 8 0 0 1 37.4 21 H10.6 A8 8 0 0 1 2.6 13 V12 A8 8 0 0 1 10.6 4 Z"/>
    <path d="M11 12.5 L25 12.5 M33.4 9.9 L38.6 15.1 M38.6 9.9 L33.4 15.1"/>
    </g>
    <g data-part="rest">
    <path class="s ac" d="M10.2 27 H19 A7.6 7.6 0 0 1 26.6 34.6 V35.4 A7.6 7.6 0 0 1 19 43 H10.2 A7.6 7.6 0 0 1 2.6 35.4 V34.6 A7.6 7.6 0 0 1 10.2 27 Z"/>
    <path class="s ac" d="M37.6 27 H37.8 A7.6 7.6 0 0 1 45.4 34.6 V35.4 A7.6 7.6 0 0 1 37.8 43 H37.6 A7.6 7.6 0 0 1 30 35.4 V34.6 A7.6 7.6 0 0 1 37.6 27 Z"/>
    <path d="M10.6 35 L18.6 35"/>
    </g>`,
  pen: { 0: [17.6, 7.3], 2: [8, 6.2] },
  parts: { chip: null, rest: null },
  motion: [
    { verb: "pop", part: "chip", scale: 1.05, sfx: "deny" },
  ],
};
