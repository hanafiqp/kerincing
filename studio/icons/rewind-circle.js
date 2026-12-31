// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "rewind-circle", label: "Rewind circle", group: "Signs on a circle", story: "Button swells, rushes back", color: "#FF8F4A",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c16f43" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF8F4A"/>
    <g data-part="mark">
    <path d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z" fill="#ffe6d7"/>
    <path d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z" fill="#ffe6d7"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/>
    <path class="ko" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M32.56 29.02 Q32.56 30.7 31.24 29.67 L25.13 25.02 Q23.81 24 25.13 22.98 L31.24 18.33 Q32.56 17.3 32.56 18.98 Z"/>
    <path class="s lt" d="M23.81 29.02 Q23.81 30.7 22.49 29.67 L16.39 25.02 Q15.07 24 16.39 22.98 L22.49 18.33 Q23.81 17.3 23.81 18.98 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [-4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150 },
  ],
};
