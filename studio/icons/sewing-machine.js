// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sewing-machine", label: "Sewing machine", group: "Wear & sew", story: "Needle runs along", color: "#16B8C4", accent: "#FF8A3D",
  body: "metal", size: 1.4,
  glass: { front: ["body"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M6.4 35 H41.6 A2.8 2.8 0 0 1 44.4 37.8 V40.6 A2.8 2.8 0 0 1 41.6 43.4 H6.4 A2.8 2.8 0 0 1 3.6 40.6 V37.8 A2.8 2.8 0 0 1 6.4 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M6.4 35 H41.6 A2.8 2.8 0 0 1 44.4 37.8 V40.6 A2.8 2.8 0 0 1 41.6 43.4 H6.4 A2.8 2.8 0 0 1 3.6 40.6 V37.8 A2.8 2.8 0 0 1 6.4 35 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M6 8 H34 A9 9 0 0 1 43 17 V35 H31 V21 H16 V27 H6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6 8 H34 A9 9 0 0 1 43 17 V35 H31 V21 H16 V27 H6 Z" fill="#16B8C4"/>
    <path d="M11 27 L11 34" fill="none" stroke="#26315C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="37" cy="15.4" r="2.6" fill="#26315C"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M6.4 35 H41.6 A2.8 2.8 0 0 1 44.4 37.8 V40.6 A2.8 2.8 0 0 1 41.6 43.4 H6.4 A2.8 2.8 0 0 1 3.6 40.6 V37.8 A2.8 2.8 0 0 1 6.4 35 Z"/>
    <path d="M6.4 35 H41.6 A2.8 2.8 0 0 1 44.4 37.8 V40.6 A2.8 2.8 0 0 1 41.6 43.4 H6.4 A2.8 2.8 0 0 1 3.6 40.6 V37.8 A2.8 2.8 0 0 1 6.4 35 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M6 8 H34 A9 9 0 0 1 43 17 V35 H31 V21 H16 V27 H6 Z"/>
    <path d="M6 8 H34 A9 9 0 0 1 43 17 V35 H31 V21 H16 V27 H6 Z"/>
    <path class="ko" d="M10.89 27 Q9.49 27 9.49 28.4 L9.49 32.6 Q9.49 34 10.89 34 L11.11 34 Q12.51 34 12.51 32.6 L12.51 28.4 Q12.51 27 11.11 27 Z"/>
    <circle class="ko" cx="37" cy="15.4" r="2.6"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M6.4 35 H41.6 A2.8 2.8 0 0 1 44.4 37.8 V40.6 A2.8 2.8 0 0 1 41.6 43.4 H6.4 A2.8 2.8 0 0 1 3.6 40.6 V37.8 A2.8 2.8 0 0 1 6.4 35 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M6 8 H34 A9 9 0 0 1 43 17 V35 H31 V21 H16 V27 H6 Z"/>
    <path d="M11 27 L11 34"/>
    <circle class="dot" cx="37" cy="15.4" r="2.21"/>
    </g>`,
  pen: { 1: [87.8, 7.4] },
  parts: { base: null, body: null },
  motion: [
    { verb: "ring", part: "body", pivot: [24, 44], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "motor" },
  ],
};
