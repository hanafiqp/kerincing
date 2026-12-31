// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bakso", label: "Bakso", group: "More food", story: "Bounces in the bowl", color: "#4A90FF", accent: "#A9683A",
  body: "food", size: 0.5,
  glass: { front: ["bowl"], back: ["balls"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="balls">
    <path class="sh" d="M8.6 16 A6 6 0 1 0 20.6 16 A6 6 0 1 0 8.6 16 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M8.6 16 A6 6 0 1 0 20.6 16 A6 6 0 1 0 8.6 16 Z" fill="#A9683A"/>
    <path class="sh" d="M19.4 12.6 A6.6 6.6 0 1 0 32.6 12.6 A6.6 6.6 0 1 0 19.4 12.6 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M19.4 12.6 A6.6 6.6 0 1 0 32.6 12.6 A6.6 6.6 0 1 0 19.4 12.6 Z" fill="#A9683A"/>
    <path class="sh" d="M31 17 A5 5 0 1 0 41 17 A5 5 0 1 0 31 17 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M31 17 A5 5 0 1 0 41 17 A5 5 0 1 0 31 17 Z" fill="#A9683A"/>
    </g>
    <g data-part="bowl">
    <path class="sh" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z" fill="#4A90FF"/>
    <path d="M13 29 L22 32 L35 29" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="balls">
    <path class="gap" d="M8.6 16 A6 6 0 1 0 20.6 16 A6 6 0 1 0 8.6 16 Z"/>
    <path d="M8.6 16 A6 6 0 1 0 20.6 16 A6 6 0 1 0 8.6 16 Z"/>
    <path class="gap" d="M19.4 12.6 A6.6 6.6 0 1 0 32.6 12.6 A6.6 6.6 0 1 0 19.4 12.6 Z"/>
    <path d="M19.4 12.6 A6.6 6.6 0 1 0 32.6 12.6 A6.6 6.6 0 1 0 19.4 12.6 Z"/>
    <path class="gap" d="M31 17 A5 5 0 1 0 41 17 A5 5 0 1 0 31 17 Z"/>
    <path d="M31 17 A5 5 0 1 0 41 17 A5 5 0 1 0 31 17 Z"/>
    </g>
    <g data-part="bowl">
    <path class="gap" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path class="ko" d="M12.96 29.11 Q12.49 30.54 13.91 31.01 L21.16 33.43 Q21.92 33.68 22.7 33.5 L33.9 30.92 Q35.36 30.58 35.03 29.12 L34.97 28.88 Q34.64 27.42 33.17 27.76 L22.86 30.14 Q22.08 30.32 21.32 30.07 L14.94 27.94 Q13.51 27.46 13.04 28.89 Z"/>
    </g>`,
  line: `
    <g data-part="balls">
    <path class="s ac" d="M8.6 16 A6 6 0 1 0 20.6 16 A6 6 0 1 0 8.6 16 Z"/>
    <path class="s ac" d="M19.4 12.6 A6.6 6.6 0 1 0 32.6 12.6 A6.6 6.6 0 1 0 19.4 12.6 Z"/>
    <path class="s ac" d="M31 17 A5 5 0 1 0 41 17 A5 5 0 1 0 31 17 Z"/>
    </g>
    <g data-part="bowl">
    <path class="s" d="M3.6 20.6 H44.4 C44 32 38 38 32 40 V44 H16 V40 C10 38 4 32 3.6 20.6 Z"/>
    <path d="M13 29 L22 32 L35 29"/>
    </g>`,
  pen: { 3: [45.8, 7.4] },
  parts: { balls: null, bowl: null },
  motion: [
    { verb: "slide", part: "balls", by: [0, -3], hold: 40, sfx: "boing" },
  ],
};
