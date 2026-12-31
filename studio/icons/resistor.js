// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "resistor", label: "Resistor", group: "Lab & physics", story: "Lets a little through", color: "#EDB75A", accent: "#7C8DB5",
  body: "ceramic", size: 0.1,
  glass: { front: ["body"], back: ["wires"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="wires">
    <path class="sh" d="M2.8 26.2 A2.2 2.2 0 0 1 2.8 21.8 L12 21.8 A2.2 2.2 0 0 1 12 26.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M2.8 26.2 A2.2 2.2 0 0 1 2.8 21.8 L12 21.8 A2.2 2.2 0 0 1 12 26.2 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36 26.2 A2.2 2.2 0 0 1 36 21.8 L45.2 21.8 A2.2 2.2 0 0 1 45.2 26.2 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36 26.2 A2.2 2.2 0 0 1 36 21.8 L45.2 21.8 A2.2 2.2 0 0 1 45.2 26.2 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M8 21 A7 7 0 0 1 17 15 H31 A7 7 0 0 1 40 21 V27 A7 7 0 0 1 31 33 H17 A7 7 0 0 1 8 27 Z" fill="#b48d4f" transform="translate(0 1.6)"/>
    <path d="M8 21 A7 7 0 0 1 17 15 H31 A7 7 0 0 1 40 21 V27 A7 7 0 0 1 31 33 H17 A7 7 0 0 1 8 27 Z" fill="#EDB75A"/>
    <path d="M17 17 L17 31 M24 17 L24 31 M31 17 L31 31" fill="none" stroke="#FF5263" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="wires">
    <path class="gap" d="M2.8 26.2 A2.2 2.2 0 0 1 2.8 21.8 L12 21.8 A2.2 2.2 0 0 1 12 26.2 Z"/>
    <path d="M2.8 26.2 A2.2 2.2 0 0 1 2.8 21.8 L12 21.8 A2.2 2.2 0 0 1 12 26.2 Z"/>
    <path class="gap" d="M36 26.2 A2.2 2.2 0 0 1 36 21.8 L45.2 21.8 A2.2 2.2 0 0 1 45.2 26.2 Z"/>
    <path d="M36 26.2 A2.2 2.2 0 0 1 36 21.8 L45.2 21.8 A2.2 2.2 0 0 1 45.2 26.2 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M8 21 A7 7 0 0 1 17 15 H31 A7 7 0 0 1 40 21 V27 A7 7 0 0 1 31 33 H17 A7 7 0 0 1 8 27 Z"/>
    <path d="M8 21 A7 7 0 0 1 17 15 H31 A7 7 0 0 1 40 21 V27 A7 7 0 0 1 31 33 H17 A7 7 0 0 1 8 27 Z"/>
    <path class="ko" d="M16.86 17 Q15.06 17 15.06 18.8 L15.06 29.2 Q15.06 31 16.86 31 L17.14 31 Q18.94 31 18.94 29.2 L18.94 18.8 Q18.94 17 17.14 17 Z"/>
    <path class="ko" d="M23.86 17 Q22.06 17 22.06 18.8 L22.06 29.2 Q22.06 31 23.86 31 L24.14 31 Q25.94 31 25.94 29.2 L25.94 18.8 Q25.94 17 24.14 17 Z"/>
    <path class="ko" d="M30.86 17 Q29.06 17 29.06 18.8 L29.06 29.2 Q29.06 31 30.86 31 L31.14 31 Q32.94 31 32.94 29.2 L32.94 18.8 Q32.94 17 31.14 17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="wires">
    <path class="s ac" d="M2.8 26.2 A2.2 2.2 0 0 1 2.8 21.8 L12 21.8 A2.2 2.2 0 0 1 12 26.2 Z"/>
    <path class="s ac" d="M36 26.2 A2.2 2.2 0 0 1 36 21.8 L45.2 21.8 A2.2 2.2 0 0 1 45.2 26.2 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M8 21 A7 7 0 0 1 17 15 H31 A7 7 0 0 1 40 21 V27 A7 7 0 0 1 31 33 H17 A7 7 0 0 1 8 27 Z"/>
    <path d="M17 17 L17 31 M24 17 L24 31 M31 17 L31 31"/>
    </g>
    </g>`,
  pen: { 0: "M2.1 24 L12.7 24", 1: "M35.3 24 L45.9 24", 2: [30.8, 6.5] },
  parts: { all: null, wires: "all", body: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "vibrate" },
  ],
};
