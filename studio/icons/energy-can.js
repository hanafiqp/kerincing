// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "energy-can", label: "Energy can", group: "Drinks", story: "Fizzes with power", color: "#2FC274", accent: "#FFBE2E",
  body: "metal", size: 0.3,
  glass: { front: ["can"], back: ["tab"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M14 6 H34 L37 11 V37 L34 43 H14 L11 37 V11 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M14 6 H34 L37 11 V37 L34 43 H14 L11 37 V11 Z" fill="#2FC274"/>
    <path d="M26 12 L16.6 25.6 H22.6 L20.6 36.4 L31.4 22 H25 Z" fill="#fff"/>
    </g>
    <g data-part="tab">
    <path class="sh" d="M19 6.2 A1.8 1.8 0 0 1 19 2.6 L29 2.6 A1.8 1.8 0 0 1 29 6.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19 6.2 A1.8 1.8 0 0 1 19 2.6 L29 2.6 A1.8 1.8 0 0 1 29 6.2 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path class="gap" d="M14 6 H34 L37 11 V37 L34 43 H14 L11 37 V11 Z"/>
    <path d="M14 6 H34 L37 11 V37 L34 43 H14 L11 37 V11 Z"/>
    <path class="ko" d="M26 12 L16.6 25.6 H22.6 L20.6 36.4 L31.4 22 H25 Z"/>
    </g>
    <g data-part="tab">
    <path class="gap" d="M19 6.2 A1.8 1.8 0 0 1 19 2.6 L29 2.6 A1.8 1.8 0 0 1 29 6.2 Z"/>
    <path d="M19 6.2 A1.8 1.8 0 0 1 19 2.6 L29 2.6 A1.8 1.8 0 0 1 29 6.2 Z"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M14 6 H34 L37 11 V37 L34 43 H14 L11 37 V11 Z"/>
    <path class="s lt" d="M26 12 L16.6 25.6 H22.6 L20.6 36.4 L31.4 22 H25 Z"/>
    </g>
    <g data-part="tab">
    <path class="s ac" d="M19 6.2 A1.8 1.8 0 0 1 19 2.6 L29 2.6 A1.8 1.8 0 0 1 29 6.2 Z"/>
    </g>`,
  pen: { 0: [27.8, 7.4], 2: "M18.7 4.4 L29.3 4.4" },
  parts: { can: null, tab: null },
  motion: [
    { verb: "open", hinge: [10, 8], angle: -14, hold: 120, material: "soft", sfx: "snip", part: "tab" },
    { verb: "press", part: "can", depth: 1.2, sfx: "none", delay: 90 },
  ],
};
