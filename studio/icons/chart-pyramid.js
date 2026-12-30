// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-pyramid", label: "Chart pyramid", group: "Charts", story: "Layers settle on top", color: "#FFBE2E", accent: "#FF5263",
  body: "ui", size: 0.8,
  glass: { front: ["top"], back: ["low", "mid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="low">
    <path class="sh" d="M9.6 33 H38.4 L43.6 42 A1.6 1.6 0 0 1 42.2 44.4 H5.8 A1.6 1.6 0 0 1 4.4 42 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M9.6 33 H38.4 L43.6 42 A1.6 1.6 0 0 1 42.2 44.4 H5.8 A1.6 1.6 0 0 1 4.4 42 Z" fill="#FF5263"/>
    </g>
    <g data-part="mid">
    <path class="sh" d="M16.6 20.6 H31.4 L36.8 30 H11.2 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M16.6 20.6 H31.4 L36.8 30 H11.2 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M22.4 5.4 A1.9 1.9 0 0 1 25.6 5.4 L29.8 17.6 H18.2 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.4 5.4 A1.9 1.9 0 0 1 25.6 5.4 L29.8 17.6 H18.2 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="low">
    <path class="gap" d="M9.6 33 H38.4 L43.6 42 A1.6 1.6 0 0 1 42.2 44.4 H5.8 A1.6 1.6 0 0 1 4.4 42 Z"/>
    <path d="M9.6 33 H38.4 L43.6 42 A1.6 1.6 0 0 1 42.2 44.4 H5.8 A1.6 1.6 0 0 1 4.4 42 Z"/>
    </g>
    <g data-part="mid">
    <path class="gap" d="M16.6 20.6 H31.4 L36.8 30 H11.2 Z"/>
    <path d="M16.6 20.6 H31.4 L36.8 30 H11.2 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M22.4 5.4 A1.9 1.9 0 0 1 25.6 5.4 L29.8 17.6 H18.2 Z"/>
    <path d="M22.4 5.4 A1.9 1.9 0 0 1 25.6 5.4 L29.8 17.6 H18.2 Z"/>
    </g>`,
  line: `
    <g data-part="low">
    <path class="s ac" d="M9.6 33 H38.4 L43.6 42 A1.6 1.6 0 0 1 42.2 44.4 H5.8 A1.6 1.6 0 0 1 4.4 42 Z"/>
    </g>
    <g data-part="mid">
    <path class="s ac" d="M16.6 20.6 H31.4 L36.8 30 H11.2 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M22.4 5.4 A1.9 1.9 0 0 1 25.6 5.4 L29.8 17.6 H18.2 Z"/>
    </g>`,
  pen: { 0: [30.8, 6.6], 1: [16.4, 5.6] },
  parts: { low: null, mid: null, top: null },
  motion: [
    { verb: "slide", part: "top", by: [0, -4], hold: 50, sfx: "count" },
    { verb: "slide", part: "mid", by: [0, -2], hold: 50, sfx: "none", delay: 60 },
  ],
};
