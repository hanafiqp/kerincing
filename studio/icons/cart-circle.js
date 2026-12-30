// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cart-circle", label: "Cart circle", group: "Basic circles", story: "Button swells, cart rolls", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M14.42 15.81 A1.28 1.28 0 0 1 15.71 14.53 H17.38 A1.97 1.97 0 0 1 19.25 15.91 L19.76 17.59 H31.9 A1.68 1.68 0 0 1 33.53 19.65 L32.09 25.47 A2.46 2.46 0 0 1 29.67 27.36 H22.03 A2.46 2.46 0 0 1 19.65 25.57 L17.28 17.09 H15.71 A1.28 1.28 0 0 1 14.42 15.81 Z" fill="#d5e9ff"/>
    <path d="M19.91 31.35 A2.21 2.21 0 1 0 24.32 31.35 A2.21 2.21 0 1 0 19.91 31.35 Z" fill="#d5e9ff"/>
    <path d="M27.25 31.35 A2.21 2.21 0 1 0 31.66 31.35 A2.21 2.21 0 1 0 27.25 31.35 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.42 15.81 A1.28 1.28 0 0 1 15.71 14.53 H17.38 A1.97 1.97 0 0 1 19.25 15.91 L19.76 17.59 H31.9 A1.68 1.68 0 0 1 33.53 19.65 L32.09 25.47 A2.46 2.46 0 0 1 29.67 27.36 H22.03 A2.46 2.46 0 0 1 19.65 25.57 L17.28 17.09 H15.71 A1.28 1.28 0 0 1 14.42 15.81 Z"/>
    <path class="ko" d="M19.91 31.35 A2.21 2.21 0 1 0 24.32 31.35 A2.21 2.21 0 1 0 19.91 31.35 Z"/>
    <path class="ko" d="M27.25 31.35 A2.21 2.21 0 1 0 31.66 31.35 A2.21 2.21 0 1 0 27.25 31.35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M14.42 15.81 A1.28 1.28 0 0 1 15.71 14.53 H17.38 A1.97 1.97 0 0 1 19.25 15.91 L19.76 17.59 H31.9 A1.68 1.68 0 0 1 33.53 19.65 L32.09 25.47 A2.46 2.46 0 0 1 29.67 27.36 H22.03 A2.46 2.46 0 0 1 19.65 25.57 L17.28 17.09 H15.71 A1.28 1.28 0 0 1 14.42 15.81 Z"/>
    <path class="s lt" d="M19.91 31.35 A2.21 2.21 0 1 0 24.32 31.35 A2.21 2.21 0 1 0 19.91 31.35 Z"/>
    <path class="s lt" d="M27.25 31.35 A2.21 2.21 0 1 0 31.66 31.35 A2.21 2.21 0 1 0 27.25 31.35 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4.4, 0], hold: 70, sfx: "rattle", delay: 150 },
  ],
};
