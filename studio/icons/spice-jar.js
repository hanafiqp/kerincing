// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "spice-jar", label: "Spice jar", group: "Kitchen things", story: "A pinch of heat", color: "#FF5263", accent: "#7C8DB5",
  body: "glass", size: 0.2,
  glass: { front: ["jar"], back: ["cap"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cap">
    <path class="sh" d="M14 14 V8 A4.6 4.6 0 0 1 18.6 3.4 H29.4 A4.6 4.6 0 0 1 34 8 V14 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M14 14 V8 A4.6 4.6 0 0 1 18.6 3.4 H29.4 A4.6 4.6 0 0 1 34 8 V14 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M16 15.4 H32 A5 5 0 0 1 37 20.4 V39.4 A5 5 0 0 1 32 44.4 H16 A5 5 0 0 1 11 39.4 V20.4 A5 5 0 0 1 16 15.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M16 15.4 H32 A5 5 0 0 1 37 20.4 V39.4 A5 5 0 0 1 32 44.4 H16 A5 5 0 0 1 11 39.4 V20.4 A5 5 0 0 1 16 15.4 Z" fill="#FF5263"/>
    <path d="M11.8 22 H36.2 A0.8 0.8 0 0 1 37 22.8 V35.2 A0.8 0.8 0 0 1 36.2 36 H11.8 A0.8 0.8 0 0 1 11 35.2 V22.8 A0.8 0.8 0 0 1 11.8 22 Z" fill="#ffd9dd"/>
    <path d="M29.89 25.22 L29.34 26.96 L28.36 28.5 L27.02 29.73 L25.39 30.58 L23.61 30.97 L21.78 30.89" fill="none" stroke="#FF5263" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cap">
    <path class="gap" d="M14 14 V8 A4.6 4.6 0 0 1 18.6 3.4 H29.4 A4.6 4.6 0 0 1 34 8 V14 Z"/>
    <path d="M14 14 V8 A4.6 4.6 0 0 1 18.6 3.4 H29.4 A4.6 4.6 0 0 1 34 8 V14 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M16 15.4 H32 A5 5 0 0 1 37 20.4 V39.4 A5 5 0 0 1 32 44.4 H16 A5 5 0 0 1 11 39.4 V20.4 A5 5 0 0 1 16 15.4 Z"/>
    <path d="M16 15.4 H32 A5 5 0 0 1 37 20.4 V39.4 A5 5 0 0 1 32 44.4 H16 A5 5 0 0 1 11 39.4 V20.4 A5 5 0 0 1 16 15.4 Z"/>
    <path class="ko" d="M11.8 22 H36.2 A0.8 0.8 0 0 1 37 22.8 V35.2 A0.8 0.8 0 0 1 36.2 36 H11.8 A0.8 0.8 0 0 1 11 35.2 V22.8 A0.8 0.8 0 0 1 11.8 22 Z"/>
    <path class="ko" d="M28.79 24.87 Q28.04 24.63 27.8 25.38 L27.76 25.5 Q27.57 26.13 27.21 26.68 L27.21 26.68 Q26.86 27.24 26.38 27.68 L26.38 27.68 Q25.89 28.13 25.31 28.43 L25.31 28.43 Q24.72 28.74 24.08 28.88 L24.08 28.88 Q23.44 29.02 22.78 28.99 L22.65 28.99 Q21.87 28.95 21.83 29.74 L21.75 31.8 Q21.7 32.84 22.74 32.88 L22.98 32.89 Q23.78 32.93 24.56 32.75 L25.28 32.59 Q26.06 32.42 26.77 32.05 L27.43 31.71 Q28.14 31.34 28.73 30.8 L29.27 30.3 Q29.86 29.76 30.29 29.09 L30.69 28.46 Q31.12 27.79 31.36 27.02 L31.43 26.79 Q31.75 25.8 30.75 25.49 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cap">
    <path class="s ac" d="M14 14 V8 A4.6 4.6 0 0 1 18.6 3.4 H29.4 A4.6 4.6 0 0 1 34 8 V14 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M16 15.4 H32 A5 5 0 0 1 37 20.4 V39.4 A5 5 0 0 1 32 44.4 H16 A5 5 0 0 1 11 39.4 V20.4 A5 5 0 0 1 16 15.4 Z"/>
    <path class="s lt" d="M11.8 22 H36.2 A0.8 0.8 0 0 1 37 22.8 V35.2 A0.8 0.8 0 0 1 36.2 36 H11.8 A0.8 0.8 0 0 1 11 35.2 V22.8 A0.8 0.8 0 0 1 11.8 22 Z"/>
    <path d="M29.89 25.22 L29.34 26.96 L28.36 28.5 L27.02 29.73 L25.39 30.58 L23.61 30.97 L21.78 30.89"/>
    </g>
    </g>`,
  pen: { 1: [52.4, 7.1], 2: [6.2, 6.2] },
  parts: { all: null, cap: "all", jar: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 8], style: "rattle", amp: 10, cycles: 3, tone: "none", sfx: "shaker" },
  ],
};
