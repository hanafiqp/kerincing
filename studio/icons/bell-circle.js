// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bell-circle", label: "Bell circle", group: "Basic circles", story: "Button swells, bell rings", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z" fill="#ffedce"/>
    <path d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z"/>
    <path class="ko" d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.1 26.79 V21.96 A5.9 5.9 0 0 1 29.9 21.96 V26.79 L31.81 29.04 A1.07 1.07 0 0 1 31.01 30.8 H16.99 A1.07 1.07 0 0 1 16.19 29.04 Z"/>
    <path class="s lt" d="M21.54 32.67 H26.46 A2.46 2.46 0 0 1 21.54 32.67 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
