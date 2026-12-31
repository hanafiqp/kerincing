// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ancient-ruins", label: "Ancient ruins", group: "Sights", story: "What is left still stands", color: "#A9B6CE", accent: "#F2C063",
  body: "stone", size: 6,
  glass: { front: ["columns"], back: ["ground"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ground">
    <path class="sh" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z" fill="#b79356" transform="translate(0 1.6)"/>
    <path d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z" fill="#F2C063"/>
    </g>
    <g data-part="columns">
    <path class="sh" d="M8 9 H13 A2 2 0 0 1 15 11 V36 A2 2 0 0 1 13 38 H8 A2 2 0 0 1 6 36 V11 A2 2 0 0 1 8 9 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M8 9 H13 A2 2 0 0 1 15 11 V36 A2 2 0 0 1 13 38 H8 A2 2 0 0 1 6 36 V11 A2 2 0 0 1 8 9 Z" fill="#A9B6CE"/>
    <path class="sh" d="M22 20 H27 A2 2 0 0 1 29 22 V36 A2 2 0 0 1 27 38 H22 A2 2 0 0 1 20 36 V22 A2 2 0 0 1 22 20 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M22 20 H27 A2 2 0 0 1 29 22 V36 A2 2 0 0 1 27 38 H22 A2 2 0 0 1 20 36 V22 A2 2 0 0 1 22 20 Z" fill="#A9B6CE"/>
    <path class="sh" d="M36 12 H41 A2 2 0 0 1 43 14 V36 A2 2 0 0 1 41 38 H36 A2 2 0 0 1 34 36 V14 A2 2 0 0 1 36 12 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M36 12 H41 A2 2 0 0 1 43 14 V36 A2 2 0 0 1 41 38 H36 A2 2 0 0 1 34 36 V14 A2 2 0 0 1 36 12 Z" fill="#A9B6CE"/>
    <path class="sh" d="M5.6 4 H24.6 A2 2 0 0 1 26.6 6 V9 A2 2 0 0 1 24.6 11 H5.6 A2 2 0 0 1 3.6 9 V6 A2 2 0 0 1 5.6 4 Z" fill="#818ca5" transform="translate(0 1.6)"/>
    <path d="M5.6 4 H24.6 A2 2 0 0 1 26.6 6 V9 A2 2 0 0 1 24.6 11 H5.6 A2 2 0 0 1 3.6 9 V6 A2 2 0 0 1 5.6 4 Z" fill="#A9B6CE"/>
    <path d="M10.4 15 L10.4 33 M24.4 26 L24.4 33 M38.4 18 L38.4 33" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ground">
    <path class="gap" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    <path d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    </g>
    <g data-part="columns">
    <path class="gap" d="M8 9 H13 A2 2 0 0 1 15 11 V36 A2 2 0 0 1 13 38 H8 A2 2 0 0 1 6 36 V11 A2 2 0 0 1 8 9 Z"/>
    <path d="M8 9 H13 A2 2 0 0 1 15 11 V36 A2 2 0 0 1 13 38 H8 A2 2 0 0 1 6 36 V11 A2 2 0 0 1 8 9 Z"/>
    <path class="gap" d="M22 20 H27 A2 2 0 0 1 29 22 V36 A2 2 0 0 1 27 38 H22 A2 2 0 0 1 20 36 V22 A2 2 0 0 1 22 20 Z"/>
    <path d="M22 20 H27 A2 2 0 0 1 29 22 V36 A2 2 0 0 1 27 38 H22 A2 2 0 0 1 20 36 V22 A2 2 0 0 1 22 20 Z"/>
    <path class="gap" d="M36 12 H41 A2 2 0 0 1 43 14 V36 A2 2 0 0 1 41 38 H36 A2 2 0 0 1 34 36 V14 A2 2 0 0 1 36 12 Z"/>
    <path d="M36 12 H41 A2 2 0 0 1 43 14 V36 A2 2 0 0 1 41 38 H36 A2 2 0 0 1 34 36 V14 A2 2 0 0 1 36 12 Z"/>
    <path class="gap" d="M5.6 4 H24.6 A2 2 0 0 1 26.6 6 V9 A2 2 0 0 1 24.6 11 H5.6 A2 2 0 0 1 3.6 9 V6 A2 2 0 0 1 5.6 4 Z"/>
    <path d="M5.6 4 H24.6 A2 2 0 0 1 26.6 6 V9 A2 2 0 0 1 24.6 11 H5.6 A2 2 0 0 1 3.6 9 V6 A2 2 0 0 1 5.6 4 Z"/>
    <path class="ko" d="M10.3 15 Q9.1 15 9.1 16.2 L9.1 31.8 Q9.1 33 10.3 33 L10.5 33 Q11.7 33 11.7 31.8 L11.7 16.2 Q11.7 15 10.5 15 Z"/>
    <path class="ko" d="M24.3 26 Q23.1 26 23.1 27.2 L23.1 31.8 Q23.1 33 24.3 33 L24.5 33 Q25.7 33 25.7 31.8 L25.7 27.2 Q25.7 26 24.5 26 Z"/>
    <path class="ko" d="M38.3 18 Q37.1 18 37.1 19.2 L37.1 31.8 Q37.1 33 38.3 33 L38.5 33 Q39.7 33 39.7 31.8 L39.7 19.2 Q39.7 18 38.5 18 Z"/>
    </g>`,
  line: `
    <g data-part="ground">
    <path class="s ac" d="M5.4 38.4 H42.6 A2 2 0 0 1 44.6 40.4 V42.4 A2 2 0 0 1 42.6 44.4 H5.4 A2 2 0 0 1 3.4 42.4 V40.4 A2 2 0 0 1 5.4 38.4 Z"/>
    </g>
    <g data-part="columns">
    <path class="s" d="M8 9 H13 A2 2 0 0 1 15 11 V36 A2 2 0 0 1 13 38 H8 A2 2 0 0 1 6 36 V11 A2 2 0 0 1 8 9 Z"/>
    <path class="s" d="M22 20 H27 A2 2 0 0 1 29 22 V36 A2 2 0 0 1 27 38 H22 A2 2 0 0 1 20 36 V22 A2 2 0 0 1 22 20 Z"/>
    <path class="s" d="M36 12 H41 A2 2 0 0 1 43 14 V36 A2 2 0 0 1 41 38 H36 A2 2 0 0 1 34 36 V14 A2 2 0 0 1 36 12 Z"/>
    <path class="s" d="M5.6 4 H24.6 A2 2 0 0 1 26.6 6 V9 A2 2 0 0 1 24.6 11 H5.6 A2 2 0 0 1 3.6 9 V6 A2 2 0 0 1 5.6 4 Z"/>
    <path d="M10.4 15 L10.4 33 M24.4 26 L24.4 33 M38.4 18 L38.4 33"/>
    </g>`,
  pen: { 0: "M4.7 41.4 L43.3 41.4", 1: [11, 6.2], 3: [9.8, 6.2], 4: "M4.9 7.5 L25.3 7.5" },
  parts: { ground: null, columns: null },
  motion: [
    { verb: "ring", part: "columns", pivot: [24, 44], style: "rattle", amp: 3, cycles: 3, tone: "none", sfx: "crunch" },
  ],
};
