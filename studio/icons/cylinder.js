// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cylinder", label: "Cylinder", group: "Basic shapes", story: "Top presses down", color: "#3F9BFF",
  body: "metal", size: 1,
  glass: { front: ["can"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="can">
    <path class="sh" d="M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z" fill="#6f97c9" transform="translate(0 1.6)"/>
    <path d="M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z" fill="#90c5ff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="can">
    <path class="gap" d="M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z"/>
    <path d="M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z"/>
    <path d="M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z"/>
    </g>`,
  line: `
    <g data-part="can">
    <path class="s" d="M7 10.6 V37 A17 7 0 0 0 41 37 V10.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M7 10.6 A17 7 0 1 0 41 10.6 A17 7 0 1 0 7 10.6 Z"/>
    </g>`,
  pen: { 0: [80.6, 7.4], 1: "M9.29 7.9 L15.19 10.36 L32.81 10.36 L38.71 7.9" },
  parts: { can: null, top: null },
  motion: [
    { verb: "press", part: "top", depth: 2, sfx: "round" },
  ],
};
