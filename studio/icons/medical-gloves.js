// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "medical-gloves", label: "Medical gloves", group: "Medicine", story: "Snap", color: "#16B8C4", accent: "#4A90FF",
  body: "rubber", size: 0.3,
  glass: { front: ["glove"], back: [], top: ["lines", "cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glove">
    <path class="sh" d="M15 45 V33 C10 30 6 25 4.6 21 A3.2 3.2 0 0 1 10.4 18.4 L14 23 V9 A3.2 3.2 0 0 1 20.4 9 V6 A3.2 3.2 0 0 1 26.8 6 V8 A3.2 3.2 0 0 1 33.2 8 V13 A3.2 3.2 0 0 1 39.6 13 V28 C39.6 33 37 36 36 38 V45 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M15 45 V33 C10 30 6 25 4.6 21 A3.2 3.2 0 0 1 10.4 18.4 L14 23 V9 A3.2 3.2 0 0 1 20.4 9 V6 A3.2 3.2 0 0 1 26.8 6 V8 A3.2 3.2 0 0 1 33.2 8 V13 A3.2 3.2 0 0 1 39.6 13 V28 C39.6 33 37 36 36 38 V45 Z" fill="#16B8C4"/>
    </g>
    <g data-part="lines">
    <path d="M20.4 13 L20.4 22 M26.8 11 L26.8 22 M33.2 15 L33.2 23" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="cuff">
    <path class="sh" d="M14.6 38 H36.4 A2.6 2.6 0 0 1 39 40.6 V42.8 A2.6 2.6 0 0 1 36.4 45.4 H14.6 A2.6 2.6 0 0 1 12 42.8 V40.6 A2.6 2.6 0 0 1 14.6 38 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14.6 38 H36.4 A2.6 2.6 0 0 1 39 40.6 V42.8 A2.6 2.6 0 0 1 36.4 45.4 H14.6 A2.6 2.6 0 0 1 12 42.8 V40.6 A2.6 2.6 0 0 1 14.6 38 Z" fill="#4A90FF"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glove">
    <path class="gap" d="M15 45 V33 C10 30 6 25 4.6 21 A3.2 3.2 0 0 1 10.4 18.4 L14 23 V9 A3.2 3.2 0 0 1 20.4 9 V6 A3.2 3.2 0 0 1 26.8 6 V8 A3.2 3.2 0 0 1 33.2 8 V13 A3.2 3.2 0 0 1 39.6 13 V28 C39.6 33 37 36 36 38 V45 Z"/>
    <path d="M15 45 V33 C10 30 6 25 4.6 21 A3.2 3.2 0 0 1 10.4 18.4 L14 23 V9 A3.2 3.2 0 0 1 20.4 9 V6 A3.2 3.2 0 0 1 26.8 6 V8 A3.2 3.2 0 0 1 33.2 8 V13 A3.2 3.2 0 0 1 39.6 13 V28 C39.6 33 37 36 36 38 V45 Z"/>
    </g>
    <g data-part="lines">
    <path class="ko" d="M20.3 13 Q19 13 19 14.3 L19 20.7 Q19 22 20.3 22 L20.5 22 Q21.8 22 21.8 20.7 L21.8 14.3 Q21.8 13 20.5 13 Z"/>
    <path class="ko" d="M26.7 11 Q25.4 11 25.4 12.3 L25.4 20.7 Q25.4 22 26.7 22 L26.9 22 Q28.2 22 28.2 20.7 L28.2 12.3 Q28.2 11 26.9 11 Z"/>
    <path class="ko" d="M33.1 15 Q31.8 15 31.8 16.3 L31.8 21.7 Q31.8 23 33.1 23 L33.3 23 Q34.6 23 34.6 21.7 L34.6 16.3 Q34.6 15 33.3 15 Z"/>
    </g>
    <g data-part="cuff">
    <path class="gap" d="M14.6 38 H36.4 A2.6 2.6 0 0 1 39 40.6 V42.8 A2.6 2.6 0 0 1 36.4 45.4 H14.6 A2.6 2.6 0 0 1 12 42.8 V40.6 A2.6 2.6 0 0 1 14.6 38 Z"/>
    <path d="M14.6 38 H36.4 A2.6 2.6 0 0 1 39 40.6 V42.8 A2.6 2.6 0 0 1 36.4 45.4 H14.6 A2.6 2.6 0 0 1 12 42.8 V40.6 A2.6 2.6 0 0 1 14.6 38 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glove">
    <path class="s" d="M15 45 V33 C10 30 6 25 4.6 21 A3.2 3.2 0 0 1 10.4 18.4 L14 23 V9 A3.2 3.2 0 0 1 20.4 9 V6 A3.2 3.2 0 0 1 26.8 6 V8 A3.2 3.2 0 0 1 33.2 8 V13 A3.2 3.2 0 0 1 39.6 13 V28 C39.6 33 37 36 36 38 V45 Z"/>
    </g>
    <g data-part="lines">
    <path d="M20.4 13 L20.4 22 M26.8 11 L26.8 22 M33.2 15 L33.2 23"/>
    </g>
    <g data-part="cuff">
    <path class="s ac" d="M14.6 38 H36.4 A2.6 2.6 0 0 1 39 40.6 V42.8 A2.6 2.6 0 0 1 36.4 45.4 H14.6 A2.6 2.6 0 0 1 12 42.8 V40.6 A2.6 2.6 0 0 1 14.6 38 Z"/>
    </g>
    </g>`,
  pen: { 0: [109.4, 7.4], 2: "M13.3 41.7 L37.7 41.7" },
  parts: { all: null, glove: "all", lines: "all", cuff: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [25, 44], amp: 7, cycles: 2, tone: "none", sfx: "snip" },
  ],
};
