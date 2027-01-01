// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sales-terminal", label: "Sales terminal", group: "Stock & sales", story: "Insert card, smile", color: "#4A90FF", accent: "#2FC274",
  body: "plastic", size: 1,
  glass: { front: ["screen", "drawer"], back: ["neck"], top: ["pay"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="screen">
    <path class="sh" d="M10.6 4 H37.4 A4.6 4.6 0 0 1 42 8.6 V22.4 A4.6 4.6 0 0 1 37.4 27 H10.6 A4.6 4.6 0 0 1 6 22.4 V8.6 A4.6 4.6 0 0 1 10.6 4 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M10.6 4 H37.4 A4.6 4.6 0 0 1 42 8.6 V22.4 A4.6 4.6 0 0 1 37.4 27 H10.6 A4.6 4.6 0 0 1 6 22.4 V8.6 A4.6 4.6 0 0 1 10.6 4 Z" fill="#4A90FF"/>
    <path d="M13 12 L26 12 M13 19 L20 19" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="pay">
    <path class="sh" d="M30.8 16 H36.2 A1.8 1.8 0 0 1 38 17.8 V20.2 A1.8 1.8 0 0 1 36.2 22 H30.8 A1.8 1.8 0 0 1 29 20.2 V17.8 A1.8 1.8 0 0 1 30.8 16 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M30.8 16 H36.2 A1.8 1.8 0 0 1 38 17.8 V20.2 A1.8 1.8 0 0 1 36.2 22 H30.8 A1.8 1.8 0 0 1 29 20.2 V17.8 A1.8 1.8 0 0 1 30.8 16 Z" fill="#2FC274"/>
    </g>
    <g data-part="neck">
    <path class="sh" d="M21 27 H27 A1 1 0 0 1 28 28 V34 A1 1 0 0 1 27 35 H21 A1 1 0 0 1 20 34 V28 A1 1 0 0 1 21 27 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M21 27 H27 A1 1 0 0 1 28 28 V34 A1 1 0 0 1 27 35 H21 A1 1 0 0 1 20 34 V28 A1 1 0 0 1 21 27 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="drawer">
    <path class="sh" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V40.8 A4 4 0 0 1 41 44.8 H7 A4 4 0 0 1 3 40.8 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V40.8 A4 4 0 0 1 41 44.8 H7 A4 4 0 0 1 3 40.8 V37.4 A4 4 0 0 1 7 33.4 Z" fill="#26315C"/>
    <path d="M19 39 L29 39" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="screen">
    <path class="gap" d="M10.6 4 H37.4 A4.6 4.6 0 0 1 42 8.6 V22.4 A4.6 4.6 0 0 1 37.4 27 H10.6 A4.6 4.6 0 0 1 6 22.4 V8.6 A4.6 4.6 0 0 1 10.6 4 Z"/>
    <path d="M10.6 4 H37.4 A4.6 4.6 0 0 1 42 8.6 V22.4 A4.6 4.6 0 0 1 37.4 27 H10.6 A4.6 4.6 0 0 1 6 22.4 V8.6 A4.6 4.6 0 0 1 10.6 4 Z"/>
    <path class="ko" d="M13 12.14 Q13 13.84 14.7 13.84 L24.3 13.84 Q26 13.84 26 12.14 L26 11.86 Q26 10.16 24.3 10.16 L14.7 10.16 Q13 10.16 13 11.86 Z"/>
    <path class="ko" d="M13 19.14 Q13 20.84 14.7 20.84 L18.3 20.84 Q20 20.84 20 19.14 L20 18.86 Q20 17.16 18.3 17.16 L14.7 17.16 Q13 17.16 13 18.86 Z"/>
    </g>
    <g data-part="pay">
    <path class="gap" d="M30.8 16 H36.2 A1.8 1.8 0 0 1 38 17.8 V20.2 A1.8 1.8 0 0 1 36.2 22 H30.8 A1.8 1.8 0 0 1 29 20.2 V17.8 A1.8 1.8 0 0 1 30.8 16 Z"/>
    <path d="M30.8 16 H36.2 A1.8 1.8 0 0 1 38 17.8 V20.2 A1.8 1.8 0 0 1 36.2 22 H30.8 A1.8 1.8 0 0 1 29 20.2 V17.8 A1.8 1.8 0 0 1 30.8 16 Z"/>
    </g>
    <g data-part="neck">
    <path class="gap" d="M21 27 H27 A1 1 0 0 1 28 28 V34 A1 1 0 0 1 27 35 H21 A1 1 0 0 1 20 34 V28 A1 1 0 0 1 21 27 Z"/>
    <path d="M21 27 H27 A1 1 0 0 1 28 28 V34 A1 1 0 0 1 27 35 H21 A1 1 0 0 1 20 34 V28 A1 1 0 0 1 21 27 Z"/>
    </g>
    <g data-part="drawer">
    <path class="gap" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V40.8 A4 4 0 0 1 41 44.8 H7 A4 4 0 0 1 3 40.8 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    <path d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V40.8 A4 4 0 0 1 41 44.8 H7 A4 4 0 0 1 3 40.8 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    <path class="ko" d="M19 39.13 Q19 40.73 20.6 40.73 L27.4 40.73 Q29 40.73 29 39.13 L29 38.87 Q29 37.27 27.4 37.27 L20.6 37.27 Q19 37.27 19 38.87 Z"/>
    </g>`,
  line: `
    <g data-part="screen">
    <path class="s" d="M10.6 4 H37.4 A4.6 4.6 0 0 1 42 8.6 V22.4 A4.6 4.6 0 0 1 37.4 27 H10.6 A4.6 4.6 0 0 1 6 22.4 V8.6 A4.6 4.6 0 0 1 10.6 4 Z"/>
    <path d="M13 12 L26 12 M13 19 L20 19"/>
    </g>
    <g data-part="pay">
    <path class="s ac" d="M30.8 16 H36.2 A1.8 1.8 0 0 1 38 17.8 V20.2 A1.8 1.8 0 0 1 36.2 22 H30.8 A1.8 1.8 0 0 1 29 20.2 V17.8 A1.8 1.8 0 0 1 30.8 16 Z"/>
    </g>
    <g data-part="neck">
    <path class="s ac" d="M21 27 H27 A1 1 0 0 1 28 28 V34 A1 1 0 0 1 27 35 H21 A1 1 0 0 1 20 34 V28 A1 1 0 0 1 21 27 Z"/>
    </g>
    <g data-part="drawer">
    <path class="s ac" d="M7 33.4 H41 A4 4 0 0 1 45 37.4 V40.8 A4 4 0 0 1 41 44.8 H7 A4 4 0 0 1 3 40.8 V37.4 A4 4 0 0 1 7 33.4 Z"/>
    <path d="M19 39 L29 39"/>
    </g>`,
  pen: { 0: [17.6, 7.4], 4: [28.4, 7] },
  parts: { screen: null, pay: null, neck: null, drawer: null },
  motion: [
    { verb: "press", part: "pay", depth: 1.6, sfx: "key" },
    { verb: "slide", part: "drawer", by: [0, 2], hold: 50, sfx: "none", delay: 140 },
  ],
};
