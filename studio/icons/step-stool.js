// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "step-stool", label: "Step stool", group: "Home things", story: "Just out of reach", color: "#FFBE2E", accent: "#4A90FF",
  body: "wood", size: 1.4,
  glass: { front: ["steps"], back: ["legs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="legs">
    <path class="sh" d="M9.54 15.54 A2.5 2.5 0 0 1 14.46 16.46 L9.46 43.46 A2.5 2.5 0 0 1 4.54 42.54 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M9.54 15.54 A2.5 2.5 0 0 1 14.46 16.46 L9.46 43.46 A2.5 2.5 0 0 1 4.54 42.54 Z" fill="#4A90FF"/>
    <path class="sh" d="M33.54 16.46 A2.5 2.5 0 0 1 38.46 15.54 L43.46 42.54 A2.5 2.5 0 0 1 38.54 43.46 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33.54 16.46 A2.5 2.5 0 0 1 38.46 15.54 L43.46 42.54 A2.5 2.5 0 0 1 38.54 43.46 Z" fill="#4A90FF"/>
    </g>
    <g data-part="steps">
    <path class="sh" d="M11 8 H37 A3 3 0 0 1 40 11 V13 A3 3 0 0 1 37 16 H11 A3 3 0 0 1 8 13 V11 A3 3 0 0 1 11 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M11 8 H37 A3 3 0 0 1 40 11 V13 A3 3 0 0 1 37 16 H11 A3 3 0 0 1 8 13 V11 A3 3 0 0 1 11 8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M10.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V31.4 A2.6 2.6 0 0 1 37.4 34 H10.6 A2.6 2.6 0 0 1 8 31.4 V29.6 A2.6 2.6 0 0 1 10.6 27 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M10.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V31.4 A2.6 2.6 0 0 1 37.4 34 H10.6 A2.6 2.6 0 0 1 8 31.4 V29.6 A2.6 2.6 0 0 1 10.6 27 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="legs">
    <path class="gap" d="M9.54 15.54 A2.5 2.5 0 0 1 14.46 16.46 L9.46 43.46 A2.5 2.5 0 0 1 4.54 42.54 Z"/>
    <path d="M9.54 15.54 A2.5 2.5 0 0 1 14.46 16.46 L9.46 43.46 A2.5 2.5 0 0 1 4.54 42.54 Z"/>
    <path class="gap" d="M33.54 16.46 A2.5 2.5 0 0 1 38.46 15.54 L43.46 42.54 A2.5 2.5 0 0 1 38.54 43.46 Z"/>
    <path d="M33.54 16.46 A2.5 2.5 0 0 1 38.46 15.54 L43.46 42.54 A2.5 2.5 0 0 1 38.54 43.46 Z"/>
    </g>
    <g data-part="steps">
    <path class="gap" d="M11 8 H37 A3 3 0 0 1 40 11 V13 A3 3 0 0 1 37 16 H11 A3 3 0 0 1 8 13 V11 A3 3 0 0 1 11 8 Z"/>
    <path d="M11 8 H37 A3 3 0 0 1 40 11 V13 A3 3 0 0 1 37 16 H11 A3 3 0 0 1 8 13 V11 A3 3 0 0 1 11 8 Z"/>
    <path class="gap" d="M10.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V31.4 A2.6 2.6 0 0 1 37.4 34 H10.6 A2.6 2.6 0 0 1 8 31.4 V29.6 A2.6 2.6 0 0 1 10.6 27 Z"/>
    <path d="M10.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V31.4 A2.6 2.6 0 0 1 37.4 34 H10.6 A2.6 2.6 0 0 1 8 31.4 V29.6 A2.6 2.6 0 0 1 10.6 27 Z"/>
    </g>`,
  line: `
    <g data-part="legs">
    <path class="s ac" d="M9.54 15.54 A2.5 2.5 0 0 1 14.46 16.46 L9.46 43.46 A2.5 2.5 0 0 1 4.54 42.54 Z"/>
    <path class="s ac" d="M33.54 16.46 A2.5 2.5 0 0 1 38.46 15.54 L43.46 42.54 A2.5 2.5 0 0 1 38.54 43.46 Z"/>
    </g>
    <g data-part="steps">
    <path class="s" d="M11 8 H37 A3 3 0 0 1 40 11 V13 A3 3 0 0 1 37 16 H11 A3 3 0 0 1 8 13 V11 A3 3 0 0 1 11 8 Z"/>
    <path class="s" d="M10.6 27 H37.4 A2.6 2.6 0 0 1 40 29.6 V31.4 A2.6 2.6 0 0 1 37.4 34 H10.6 A2.6 2.6 0 0 1 8 31.4 V29.6 A2.6 2.6 0 0 1 10.6 27 Z"/>
    </g>`,
  pen: { 0: "M12.18 15.02 L6.82 43.98", 1: "M35.82 15.02 L41.18 43.98", 2: [18.2, 6.2], 3: "M9.3 30.5 L38.7 30.5" },
  parts: { legs: null, steps: null },
  motion: [
    { verb: "press", part: "steps", depth: 2.4, sfx: "chop" },
  ],
};
