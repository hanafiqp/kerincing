// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sink", label: "Sink", group: "Everyday things", story: "Drip, drip, drain", color: "#16B8C4", accent: "#7C8DB5",
  body: "ceramic", size: 2,
  glass: { front: ["basin"], back: ["tap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tap">
    <path class="sh" d="M14.9 22 Q16.5 22 16.5 20.4 L16.5 14 Q16.5 9.5 21 9.5 L23.25 9.5 Q25.5 9.5 25.5 11.75 L25.5 12.4 Q25.5 14 27.1 14 L28.9 14 Q30.5 14 30.5 12.4 L30.5 9.25 Q30.5 4.5 25.75 4.5 L16.5 4.5 Q11.5 4.5 11.5 9.5 L11.5 20.4 Q11.5 22 13.1 22 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14.9 22 Q16.5 22 16.5 20.4 L16.5 14 Q16.5 9.5 21 9.5 L23.25 9.5 Q25.5 9.5 25.5 11.75 L25.5 12.4 Q25.5 14 27.1 14 L28.9 14 Q30.5 14 30.5 12.4 L30.5 9.25 Q30.5 4.5 25.75 4.5 L16.5 4.5 Q11.5 4.5 11.5 9.5 L11.5 20.4 Q11.5 22 13.1 22 Z" fill="#7C8DB5"/>
    <path class="sh" d="M9 15 A2 2 0 0 1 9 11 L19 11 A2 2 0 0 1 19 15 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 15 A2 2 0 0 1 9 11 L19 11 A2 2 0 0 1 19 15 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="basin">
    <path class="sh" d="M5 25 H43 C43 34 37 38 32 38 V44.4 H16 V38 C11 38 5 34 5 25 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5 25 H43 C43 34 37 38 32 38 V44.4 H16 V38 C11 38 5 34 5 25 Z" fill="#16B8C4"/>
    <path class="sh" d="M5.8 20 H42.2 A2.8 2.8 0 0 1 45 22.8 V23.8 A2.8 2.8 0 0 1 42.2 26.6 H5.8 A2.8 2.8 0 0 1 3 23.8 V22.8 A2.8 2.8 0 0 1 5.8 20 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M5.8 20 H42.2 A2.8 2.8 0 0 1 45 22.8 V23.8 A2.8 2.8 0 0 1 42.2 26.6 H5.8 A2.8 2.8 0 0 1 3 23.8 V22.8 A2.8 2.8 0 0 1 5.8 20 Z" fill="#16B8C4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tap">
    <path class="gap" d="M14.9 22 Q16.5 22 16.5 20.4 L16.5 14 Q16.5 9.5 21 9.5 L23.25 9.5 Q25.5 9.5 25.5 11.75 L25.5 12.4 Q25.5 14 27.1 14 L28.9 14 Q30.5 14 30.5 12.4 L30.5 9.25 Q30.5 4.5 25.75 4.5 L16.5 4.5 Q11.5 4.5 11.5 9.5 L11.5 20.4 Q11.5 22 13.1 22 Z"/>
    <path d="M14.9 22 Q16.5 22 16.5 20.4 L16.5 14 Q16.5 9.5 21 9.5 L23.25 9.5 Q25.5 9.5 25.5 11.75 L25.5 12.4 Q25.5 14 27.1 14 L28.9 14 Q30.5 14 30.5 12.4 L30.5 9.25 Q30.5 4.5 25.75 4.5 L16.5 4.5 Q11.5 4.5 11.5 9.5 L11.5 20.4 Q11.5 22 13.1 22 Z"/>
    <path class="gap" d="M9 15 A2 2 0 0 1 9 11 L19 11 A2 2 0 0 1 19 15 Z"/>
    <path d="M9 15 A2 2 0 0 1 9 11 L19 11 A2 2 0 0 1 19 15 Z"/>
    </g>
    <g data-part="basin">
    <path class="gap" d="M5 25 H43 C43 34 37 38 32 38 V44.4 H16 V38 C11 38 5 34 5 25 Z"/>
    <path d="M5 25 H43 C43 34 37 38 32 38 V44.4 H16 V38 C11 38 5 34 5 25 Z"/>
    <path class="gap" d="M5.8 20 H42.2 A2.8 2.8 0 0 1 45 22.8 V23.8 A2.8 2.8 0 0 1 42.2 26.6 H5.8 A2.8 2.8 0 0 1 3 23.8 V22.8 A2.8 2.8 0 0 1 5.8 20 Z"/>
    <path d="M5.8 20 H42.2 A2.8 2.8 0 0 1 45 22.8 V23.8 A2.8 2.8 0 0 1 42.2 26.6 H5.8 A2.8 2.8 0 0 1 3 23.8 V22.8 A2.8 2.8 0 0 1 5.8 20 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tap">
    <path class="s ac" d="M14.9 22 Q16.5 22 16.5 20.4 L16.5 14 Q16.5 9.5 21 9.5 L23.25 9.5 Q25.5 9.5 25.5 11.75 L25.5 12.4 Q25.5 14 27.1 14 L28.9 14 Q30.5 14 30.5 12.4 L30.5 9.25 Q30.5 4.5 25.75 4.5 L16.5 4.5 Q11.5 4.5 11.5 9.5 L11.5 20.4 Q11.5 22 13.1 22 Z"/>
    <path class="s ac" d="M9 15 A2 2 0 0 1 9 11 L19 11 A2 2 0 0 1 19 15 Z"/>
    </g>
    <g data-part="basin">
    <path class="s" d="M5 25 H43 C43 34 37 38 32 38 V44.4 H16 V38 C11 38 5 34 5 25 Z"/>
    <path class="s" d="M5.8 20 H42.2 A2.8 2.8 0 0 1 45 22.8 V23.8 A2.8 2.8 0 0 1 42.2 26.6 H5.8 A2.8 2.8 0 0 1 3 23.8 V22.8 A2.8 2.8 0 0 1 5.8 20 Z"/>
    </g>
    </g>`,
  pen: { 0: "M14 22 L14 13 Q14 7 20 7 L24.5 7 Q28 7 28 10.5 L28 14", 1: "M8.5 13 L19.5 13", 2: [43.4, 7.2], 3: "M43.7 23.3 L4.3 23.3" },
  parts: { all: null, tap: "all", basin: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.6, sfx: "water" },
  ],
};
