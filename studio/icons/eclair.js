// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "eclair", label: "Eclair", group: "Snacks & sweets", story: "Cream sneaks out", color: "#E8AE5C", accent: "#A9683A",
  body: "food", size: 0.3,
  glass: { front: ["bun"], back: [], top: ["glaze"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bun">
    <path class="sh" d="M12 19 H36 A9 9 0 0 1 45 28 V29 A9 9 0 0 1 36 38 H12 A9 9 0 0 1 3 29 V28 A9 9 0 0 1 12 19 Z" fill="#b08651" transform="translate(0 1.6)"/>
    <path d="M12 19 H36 A9 9 0 0 1 45 28 V29 A9 9 0 0 1 36 38 H12 A9 9 0 0 1 3 29 V28 A9 9 0 0 1 12 19 Z" fill="#E8AE5C"/>
    </g>
    <g data-part="glaze">
    <path class="sh" d="M11 14 H37 A7 7 0 0 1 44 21 C44 26 40 27 37 24.4 C34 28 30 28 27 24.6 C24 28 20 28 17 24.6 C14 28 4 28 4 21 A7 7 0 0 1 11 14 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M11 14 H37 A7 7 0 0 1 44 21 C44 26 40 27 37 24.4 C34 28 30 28 27 24.6 C24 28 20 28 17 24.6 C14 28 4 28 4 21 A7 7 0 0 1 11 14 Z" fill="#A9683A"/>
    <path d="M14 19 L21 19" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bun">
    <path class="gap" d="M12 19 H36 A9 9 0 0 1 45 28 V29 A9 9 0 0 1 36 38 H12 A9 9 0 0 1 3 29 V28 A9 9 0 0 1 12 19 Z"/>
    <path d="M12 19 H36 A9 9 0 0 1 45 28 V29 A9 9 0 0 1 36 38 H12 A9 9 0 0 1 3 29 V28 A9 9 0 0 1 12 19 Z"/>
    </g>
    <g data-part="glaze">
    <path class="gap" d="M11 14 H37 A7 7 0 0 1 44 21 C44 26 40 27 37 24.4 C34 28 30 28 27 24.6 C24 28 20 28 17 24.6 C14 28 4 28 4 21 A7 7 0 0 1 11 14 Z"/>
    <path d="M11 14 H37 A7 7 0 0 1 44 21 C44 26 40 27 37 24.4 C34 28 30 28 27 24.6 C24 28 20 28 17 24.6 C14 28 4 28 4 21 A7 7 0 0 1 11 14 Z"/>
    <path class="ko" d="M14 19.11 Q14 20.51 15.4 20.51 L19.6 20.51 Q21 20.51 21 19.11 L21 18.89 Q21 17.49 19.6 17.49 L15.4 17.49 Q14 17.49 14 18.89 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bun">
    <path class="s" d="M12 19 H36 A9 9 0 0 1 45 28 V29 A9 9 0 0 1 36 38 H12 A9 9 0 0 1 3 29 V28 A9 9 0 0 1 12 19 Z"/>
    </g>
    <g data-part="glaze">
    <path class="s ac" d="M11 14 H37 A7 7 0 0 1 44 21 C44 26 40 27 37 24.4 C34 28 30 28 27 24.6 C24 28 20 28 17 24.6 C14 28 4 28 4 21 A7 7 0 0 1 11 14 Z"/>
    <path d="M14 19 L21 19"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.3], 1: "M42.69 20.37 L36.93 20.46 Q31.18 20.55 25.42 20.55 L7.47 20.55 L10.17 20.28" },
  parts: { all: null, bun: "all", glaze: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "squish" },
  ],
};
