// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "toilet-paper", label: "Toilet paper", group: "Home & furniture", story: "Rolls away", color: "#4A90FF",
  body: "paper", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="roll">
    <path class="sh" d="M14 5 H33 C39 5 43 10 43 17 C43 24 39 29 33 29 H14 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14 5 H33 C39 5 43 10 43 17 C43 24 39 29 33 29 H14 Z" fill="#4A90FF"/>
    </g>
    <g data-part="sheet">
    <path class="sh" d="M14 17 H25 V41 L21 38 L17 42 L12 38.4 L7 42 V17 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14 17 H25 V41 L21 38 L17 42 L12 38.4 L7 42 V17 Z" fill="#4A90FF"/>
    </g>
    <g data-part="end">
    <path class="sh" d="M3.6 17 A10.4 10.4 0 1 0 24.4 17 A10.4 10.4 0 1 0 3.6 17 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M3.6 17 A10.4 10.4 0 1 0 24.4 17 A10.4 10.4 0 1 0 3.6 17 Z" fill="#4A90FF"/>
    <path d="M10 17 A4 4 0 1 0 18 17 A4 4 0 1 0 10 17 Z" fill="#d7e7ff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="roll">
    <path class="gap" d="M14 5 H33 C39 5 43 10 43 17 C43 24 39 29 33 29 H14 Z"/>
    <path d="M14 5 H33 C39 5 43 10 43 17 C43 24 39 29 33 29 H14 Z"/>
    </g>
    <g data-part="sheet">
    <path class="gap" d="M14 17 H25 V41 L21 38 L17 42 L12 38.4 L7 42 V17 Z"/>
    <path d="M14 17 H25 V41 L21 38 L17 42 L12 38.4 L7 42 V17 Z"/>
    </g>
    <g data-part="end">
    <path class="gap" d="M3.6 17 A10.4 10.4 0 1 0 24.4 17 A10.4 10.4 0 1 0 3.6 17 Z"/>
    <path d="M3.6 17 A10.4 10.4 0 1 0 24.4 17 A10.4 10.4 0 1 0 3.6 17 Z"/>
    <path class="ko" d="M10 17 A4 4 0 1 0 18 17 A4 4 0 1 0 10 17 Z"/>
    </g>`,
  line: `
    <g data-part="roll">
    <path class="s" d="M14 5 H33 C39 5 43 10 43 17 C43 24 39 29 33 29 H14 Z"/>
    </g>
    <g data-part="sheet">
    <path class="s" d="M14 17 H25 V41 L21 38 L17 42 L12 38.4 L7 42 V17 Z"/>
    </g>
    <g data-part="end">
    <path class="s" d="M3.6 17 A10.4 10.4 0 1 0 24.4 17 A10.4 10.4 0 1 0 3.6 17 Z"/>
    <path class="s lt" d="M10 17 A4 4 0 1 0 18 17 A4 4 0 1 0 10 17 Z"/>
    </g>`,
  pen: { 0: [26, 6.9], 1: [60.8, 6.5] },
  parts: { roll: null, sheet: null, end: null },
  motion: [
    { verb: "slide", part: "sheet", by: [0, 3], hold: 50, sfx: "rustle" },
    { verb: "spin", part: "end", pivot: [14, 17], turns: 0.5, duration: 800, sfx: "none" },
  ],
};
