// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-histogram", label: "Chart histogram", group: "Charts", story: "A hill of bars rises", color: "#16B8C4",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="data">
    <path class="sh" d="M4 44 V34 A2 2 0 0 1 6 32 H12 V21 A2 2 0 0 1 14 19 H20 V8 A2 2 0 0 1 22 6 H27 A2 2 0 0 1 29 8 V15 H35 A2 2 0 0 1 37 17 V29 H42 A2 2 0 0 1 44 31 V44 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M4 44 V34 A2 2 0 0 1 6 32 H12 V21 A2 2 0 0 1 14 19 H20 V8 A2 2 0 0 1 22 6 H27 A2 2 0 0 1 29 8 V15 H35 A2 2 0 0 1 37 17 V29 H42 A2 2 0 0 1 44 31 V44 Z" fill="#16B8C4"/>
    </g>
    <g data-part="cuts">
    <path d="M12 34 L12 41 M20.4 22 L20.4 41 M29 18 L29 41 M37 31 L37 41" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="data">
    <path class="gap" d="M4 44 V34 A2 2 0 0 1 6 32 H12 V21 A2 2 0 0 1 14 19 H20 V8 A2 2 0 0 1 22 6 H27 A2 2 0 0 1 29 8 V15 H35 A2 2 0 0 1 37 17 V29 H42 A2 2 0 0 1 44 31 V44 Z"/>
    <path d="M4 44 V34 A2 2 0 0 1 6 32 H12 V21 A2 2 0 0 1 14 19 H20 V8 A2 2 0 0 1 22 6 H27 A2 2 0 0 1 29 8 V15 H35 A2 2 0 0 1 37 17 V29 H42 A2 2 0 0 1 44 31 V44 Z"/>
    </g>
    <g data-part="cuts">
    <path class="ko" d="M11.9 34 Q10.6 34 10.6 35.3 L10.6 39.7 Q10.6 41 11.9 41 L12.1 41 Q13.4 41 13.4 39.7 L13.4 35.3 Q13.4 34 12.1 34 Z"/>
    <path class="ko" d="M20.3 22 Q19 22 19 23.3 L19 39.7 Q19 41 20.3 41 L20.5 41 Q21.8 41 21.8 39.7 L21.8 23.3 Q21.8 22 20.5 22 Z"/>
    <path class="ko" d="M28.9 18 Q27.6 18 27.6 19.3 L27.6 39.7 Q27.6 41 28.9 41 L29.1 41 Q30.4 41 30.4 39.7 L30.4 19.3 Q30.4 18 29.1 18 Z"/>
    <path class="ko" d="M36.9 31 Q35.6 31 35.6 32.3 L35.6 39.7 Q35.6 41 36.9 41 L37.1 41 Q38.4 41 38.4 39.7 L38.4 32.3 Q38.4 31 37.1 31 Z"/>
    </g>`,
  line: `
    <g data-part="data">
    <path class="s" d="M4 44 V34 A2 2 0 0 1 6 32 H12 V21 A2 2 0 0 1 14 19 H20 V8 A2 2 0 0 1 22 6 H27 A2 2 0 0 1 29 8 V15 H35 A2 2 0 0 1 37 17 V29 H42 A2 2 0 0 1 44 31 V44 Z"/>
    </g>
    <g data-part="cuts">
    <path d="M12 34 L12 41 M20.4 22 L20.4 41 M29 18 L29 41 M37 31 L37 41"/>
    </g>`,
  pen: { 0: [78.2, 7.4] },
  parts: { data: null, cuts: null },
  motion: [
    { verb: "slide", part: "data", by: [0, -3.4], hold: 50, sfx: "count" },
    { verb: "slide", part: "cuts", by: [0, -3.4], hold: 50, sfx: "none" },
  ],
};
