// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wooden-crate", label: "Wooden crate", group: "Everyday things", story: "Heavy and full", color: "#C98A3A", accent: "#FF8A3D",
  body: "wood", size: 1.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="crate">
    <path class="sh" d="M9 7 H39 A4 4 0 0 1 43 11 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V11 A4 4 0 0 1 9 7 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M9 7 H39 A4 4 0 0 1 43 11 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V11 A4 4 0 0 1 9 7 Z" fill="#C98A3A"/>
    <path d="M6 17 L42 17 M6 33 L42 33 M13 32 L35 18" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="crate">
    <path class="gap" d="M9 7 H39 A4 4 0 0 1 43 11 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V11 A4 4 0 0 1 9 7 Z"/>
    <path d="M9 7 H39 A4 4 0 0 1 43 11 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V11 A4 4 0 0 1 9 7 Z"/>
    <path class="ko" d="M6 17.13 Q6 18.73 7.6 18.73 L40.4 18.73 Q42 18.73 42 17.13 L42 16.87 Q42 15.27 40.4 15.27 L7.6 15.27 Q6 15.27 6 16.87 Z"/>
    <path class="ko" d="M6 33.13 Q6 34.73 7.6 34.73 L40.4 34.73 Q42 34.73 42 33.13 L42 32.87 Q42 31.27 40.4 31.27 L7.6 31.27 Q6 31.27 6 32.87 Z"/>
    <path class="ko" d="M13.07 32.11 Q13.93 33.46 15.28 32.6 L34.58 20.32 Q35.93 19.46 35.07 18.11 L34.93 17.89 Q34.07 16.54 32.72 17.4 L13.42 29.68 Q12.07 30.54 12.93 31.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="crate">
    <path class="s" d="M9 7 H39 A4 4 0 0 1 43 11 V39 A4 4 0 0 1 39 43 H9 A4 4 0 0 1 5 39 V11 A4 4 0 0 1 9 7 Z"/>
    <path d="M6 17 L42 17 M6 33 L42 33 M13 32 L35 18"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { all: null, crate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "chop" },
  ],
};
