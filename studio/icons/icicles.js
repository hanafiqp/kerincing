// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "icicles", label: "Icicles", group: "Weather", story: "Tinkle in the frost", color: "#5CC8F5", accent: "#5D7BA6",
  body: "glass", size: 0.5,
  glass: { front: ["ice"], back: ["roof"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roof">
    <path class="sh" d="M6.4 5 H41.6 A3 3 0 0 1 44.6 8 V10 A3 3 0 0 1 41.6 13 H6.4 A3 3 0 0 1 3.4 10 V8 A3 3 0 0 1 6.4 5 Z" fill="#496087" transform="translate(0 1.6)"/>
    <path d="M6.4 5 H41.6 A3 3 0 0 1 44.6 8 V10 A3 3 0 0 1 41.6 13 H6.4 A3 3 0 0 1 3.4 10 V8 A3 3 0 0 1 6.4 5 Z" fill="#5D7BA6"/>
    </g>
    <g data-part="ice">
    <path class="sh" d="M6 13 H15 L11.6 31 A1.2 1.2 0 0 1 9.4 31 Z" fill="#4899c2" transform="translate(0 1.6)"/>
    <path d="M6 13 H15 L11.6 31 A1.2 1.2 0 0 1 9.4 31 Z" fill="#5CC8F5"/>
    <path class="sh" d="M17.4 13 H28 L24 43 A1.3 1.3 0 0 1 21.4 43 Z" fill="#4899c2" transform="translate(0 1.6)"/>
    <path d="M17.4 13 H28 L24 43 A1.3 1.3 0 0 1 21.4 43 Z" fill="#5CC8F5"/>
    <path class="sh" d="M30.4 13 H41 L37 33.6 A1.3 1.3 0 0 1 34.4 33.6 Z" fill="#4899c2" transform="translate(0 1.6)"/>
    <path d="M30.4 13 H41 L37 33.6 A1.3 1.3 0 0 1 34.4 33.6 Z" fill="#5CC8F5"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roof">
    <path class="gap" d="M6.4 5 H41.6 A3 3 0 0 1 44.6 8 V10 A3 3 0 0 1 41.6 13 H6.4 A3 3 0 0 1 3.4 10 V8 A3 3 0 0 1 6.4 5 Z"/>
    <path d="M6.4 5 H41.6 A3 3 0 0 1 44.6 8 V10 A3 3 0 0 1 41.6 13 H6.4 A3 3 0 0 1 3.4 10 V8 A3 3 0 0 1 6.4 5 Z"/>
    </g>
    <g data-part="ice">
    <path class="gap" d="M6 13 H15 L11.6 31 A1.2 1.2 0 0 1 9.4 31 Z"/>
    <path d="M6 13 H15 L11.6 31 A1.2 1.2 0 0 1 9.4 31 Z"/>
    <path class="gap" d="M17.4 13 H28 L24 43 A1.3 1.3 0 0 1 21.4 43 Z"/>
    <path d="M17.4 13 H28 L24 43 A1.3 1.3 0 0 1 21.4 43 Z"/>
    <path class="gap" d="M30.4 13 H41 L37 33.6 A1.3 1.3 0 0 1 34.4 33.6 Z"/>
    <path d="M30.4 13 H41 L37 33.6 A1.3 1.3 0 0 1 34.4 33.6 Z"/>
    </g>`,
  line: `
    <g data-part="roof">
    <path class="s ac" d="M6.4 5 H41.6 A3 3 0 0 1 44.6 8 V10 A3 3 0 0 1 41.6 13 H6.4 A3 3 0 0 1 3.4 10 V8 A3 3 0 0 1 6.4 5 Z"/>
    </g>
    <g data-part="ice">
    <path class="s" d="M6 13 H15 L11.6 31 A1.2 1.2 0 0 1 9.4 31 Z"/>
    <path class="s" d="M17.4 13 H28 L24 43 A1.3 1.3 0 0 1 21.4 43 Z"/>
    <path class="s" d="M30.4 13 H41 L37 33.6 A1.3 1.3 0 0 1 34.4 33.6 Z"/>
    </g>`,
  pen: { 0: [26.6, 6.7], 2: [17, 5.8] },
  parts: { roof: null, ice: null },
  motion: [
    { verb: "ring", part: "ice", pivot: [24, 8], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "ice" },
  ],
};
