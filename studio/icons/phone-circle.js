// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "phone-circle", label: "Phone circle", group: "Basic circles", story: "Button swells, phone rings", color: "#2FC274",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#279562" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#2FC274"/>
    <g data-part="mark">
    <path d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z" fill="#d1f2e0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.23 15.24 H20.11 A1.81 1.81 0 0 1 21.84 16.55 L22.63 19.48 A1.81 1.81 0 0 1 22.11 21.29 L20.66 22.55 A11.74 11.74 0 0 0 25.45 27.34 L26.71 25.89 A1.81 1.81 0 0 1 28.52 25.37 L31.45 26.16 A1.81 1.81 0 0 1 32.76 27.89 V29.77 A2.98 2.98 0 0 1 29.61 32.76 C21.75 32.21 15.79 26.25 15.24 18.39 A2.98 2.98 0 0 1 18.23 15.24 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 3, tone: "none", style: "rattle", sfx: "phone-ring", delay: 150 },
  ],
};
