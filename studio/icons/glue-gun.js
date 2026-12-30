// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "glue-gun", label: "Glue gun", group: "Tools", story: "Drips hot glue", color: "#FF8A3D", accent: "#A3B1CC",
  body: "plastic", size: 0.6,
  glass: { front: ["gun"], back: ["stick", "drop"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="stick">
    <path class="sh" d="M35.4 12 H42.6 A2.4 2.4 0 0 1 45 14.4 V16 A2.4 2.4 0 0 1 42.6 18.4 H35.4 A2.4 2.4 0 0 1 33 16 V14.4 A2.4 2.4 0 0 1 35.4 12 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M35.4 12 H42.6 A2.4 2.4 0 0 1 45 14.4 V16 A2.4 2.4 0 0 1 42.6 18.4 H35.4 A2.4 2.4 0 0 1 33 16 V14.4 A2.4 2.4 0 0 1 35.4 12 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="gun">
    <path class="sh" d="M3.6 14.4 L10 9 H33 A3 3 0 0 1 36 12 V18 A3 3 0 0 1 33 21 H31 L36 40 A3 3 0 0 1 33 44 H25 A3 3 0 0 1 22 41.6 L18.6 27 C14 28 12 25 12.4 21 H10 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3.6 14.4 L10 9 H33 A3 3 0 0 1 36 12 V18 A3 3 0 0 1 33 21 H31 L36 40 A3 3 0 0 1 33 44 H25 A3 3 0 0 1 22 41.6 L18.6 27 C14 28 12 25 12.4 21 H10 Z" fill="#FF8A3D"/>
    <path d="M19 22 L22.4 22" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="drop">
    <path class="sh" d="M2 24 A3 3 0 1 0 8 24 A3 3 0 1 0 2 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M2 24 A3 3 0 1 0 8 24 A3 3 0 1 0 2 24 Z" fill="#A3B1CC"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="stick">
    <path class="gap" d="M35.4 12 H42.6 A2.4 2.4 0 0 1 45 14.4 V16 A2.4 2.4 0 0 1 42.6 18.4 H35.4 A2.4 2.4 0 0 1 33 16 V14.4 A2.4 2.4 0 0 1 35.4 12 Z"/>
    <path d="M35.4 12 H42.6 A2.4 2.4 0 0 1 45 14.4 V16 A2.4 2.4 0 0 1 42.6 18.4 H35.4 A2.4 2.4 0 0 1 33 16 V14.4 A2.4 2.4 0 0 1 35.4 12 Z"/>
    </g>
    <g data-part="gun">
    <path class="gap" d="M3.6 14.4 L10 9 H33 A3 3 0 0 1 36 12 V18 A3 3 0 0 1 33 21 H31 L36 40 A3 3 0 0 1 33 44 H25 A3 3 0 0 1 22 41.6 L18.6 27 C14 28 12 25 12.4 21 H10 Z"/>
    <path d="M3.6 14.4 L10 9 H33 A3 3 0 0 1 36 12 V18 A3 3 0 0 1 33 21 H31 L36 40 A3 3 0 0 1 33 44 H25 A3 3 0 0 1 22 41.6 L18.6 27 C14 28 12 25 12.4 21 H10 Z"/>
    <path class="ko" d="M19 22.1 Q19 23.4 20.3 23.4 L21.1 23.4 Q22.4 23.4 22.4 22.1 L22.4 21.9 Q22.4 20.6 21.1 20.6 L20.3 20.6 Q19 20.6 19 21.9 Z"/>
    </g>
    <g data-part="drop">
    <path class="gap" d="M2 24 A3 3 0 1 0 8 24 A3 3 0 1 0 2 24 Z"/>
    <path d="M2 24 A3 3 0 1 0 8 24 A3 3 0 1 0 2 24 Z"/>
    </g>`,
  line: `
    <g data-part="stick">
    <path class="s ac" d="M35.4 12 H42.6 A2.4 2.4 0 0 1 45 14.4 V16 A2.4 2.4 0 0 1 42.6 18.4 H35.4 A2.4 2.4 0 0 1 33 16 V14.4 A2.4 2.4 0 0 1 35.4 12 Z"/>
    </g>
    <g data-part="gun">
    <path class="s" d="M3.6 14.4 L10 9 H33 A3 3 0 0 1 36 12 V18 A3 3 0 0 1 33 21 H31 L36 40 A3 3 0 0 1 33 44 H25 A3 3 0 0 1 22 41.6 L18.6 27 C14 28 12 25 12.4 21 H10 Z"/>
    <path d="M19 22 L22.4 22"/>
    </g>
    <g data-part="drop">
    <path class="s ac" d="M2 24 A3 3 0 1 0 8 24 A3 3 0 1 0 2 24 Z"/>
    </g>`,
  pen: { 1: [19.4, 7.4] },
  parts: { stick: null, gun: null, drop: null },
  motion: [
    { verb: "slide", part: "drop", by: [0, 5], hold: 50, sfx: "click" },
    { verb: "press", part: "gun", depth: 1.4, sfx: "none" },
  ],
};
