// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flag-circle", label: "Flag circle", group: "Basic circles", story: "Button swells, flag waves", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M17.49 15.18 Q16.26 15.18 16.26 16.41 L16.26 32.02 Q16.26 33.24 17.49 33.24 L17.49 33.24 Q18.71 33.24 18.71 32.02 L18.71 16.41 Q18.71 15.18 17.49 15.18 Z" fill="#ffd9dd"/>
    <path d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.49 15.18 Q16.26 15.18 16.26 16.41 L16.26 32.02 Q16.26 33.24 17.49 33.24 L17.49 33.24 Q18.71 33.24 18.71 32.02 L18.71 16.41 Q18.71 15.18 17.49 15.18 Z"/>
    <path class="ko" d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.07 14.97 C20.64 13.08 23.58 14.34 26.1 15.6 C28.62 16.86 30.72 16.86 32.61 16.02 V26.52 C30.3 27.78 27.78 27.36 25.26 26.1 C22.74 24.84 19.8 24.42 17.07 26.1 Z"/>
    <path d="M17.49 15.18 L17.49 33.24"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150 },
  ],
};
