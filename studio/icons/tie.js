// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tie", label: "Tie", group: "Clothing", story: "Pulled up neat", color: "#FF5263", accent: "#4A90FF",
  body: "cloth", size: 0.1,
  glass: { front: ["tie"], back: ["knot"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="knot">
    <path class="sh" d="M17 3.4 H31 L28 13 H20 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M17 3.4 H31 L28 13 H20 Z" fill="#4A90FF"/>
    </g>
    <g data-part="tie">
    <path class="sh" d="M20.4 14 H27.6 L34 35 L24 45 L14 35 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M20.4 14 H27.6 L34 35 L24 45 L14 35 Z" fill="#FF5263"/>
    <path d="M19 27 L27.6 20.6 M18.4 36 L31 27" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="knot">
    <path class="gap" d="M17 3.4 H31 L28 13 H20 Z"/>
    <path d="M17 3.4 H31 L28 13 H20 Z"/>
    </g>
    <g data-part="tie">
    <path class="gap" d="M20.4 14 H27.6 L34 35 L24 45 L14 35 Z"/>
    <path d="M20.4 14 H27.6 L34 35 L24 45 L14 35 Z"/>
    <path class="ko" d="M19.07 27.1 Q19.97 28.3 21.17 27.4 L27.36 22.8 Q28.57 21.9 27.67 20.7 L27.53 20.5 Q26.63 19.3 25.43 20.2 L19.24 24.8 Q18.03 25.7 18.93 26.9 Z"/>
    <path class="ko" d="M18.47 36.1 Q19.34 37.32 20.56 36.45 L30.72 29.19 Q31.94 28.32 31.07 27.1 L30.93 26.9 Q30.06 25.68 28.84 26.55 L18.68 33.81 Q17.46 34.68 18.33 35.9 Z"/>
    </g>`,
  line: `
    <g data-part="knot">
    <path class="s ac" d="M17 3.4 H31 L28 13 H20 Z"/>
    </g>
    <g data-part="tie">
    <path class="s" d="M20.4 14 H27.6 L34 35 L24 45 L14 35 Z"/>
    <path d="M19 27 L27.6 20.6 M18.4 36 L31 27"/>
    </g>`,
  pen: { 1: [30.8, 6.2] },
  parts: { knot: null, tie: null },
  motion: [
    { verb: "slide", part: "knot", by: [0, -2], hold: 50, material: "soft" },
    { verb: "ring", part: "tie", pivot: [24, 8], amp: 8, cycles: 2, tone: "none", sfx: "none" },
  ],
};
