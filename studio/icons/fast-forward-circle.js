// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "fast-forward-circle", label: "Fast forward circle", group: "Signs on a circle", story: "Button swells, rushes ahead", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z" fill="#d5e9ff"/>
    <path d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/>
    <path class="ko" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M15.44 18.98 Q15.44 17.3 16.76 18.33 L22.87 22.98 Q24.19 24 22.87 25.02 L16.76 29.67 Q15.44 30.7 15.44 29.02 Z"/>
    <path class="s lt" d="M24.19 18.98 Q24.19 17.3 25.51 18.33 L31.61 22.98 Q32.93 24 31.61 25.02 L25.51 29.67 Q24.19 30.7 24.19 29.02 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "leap", beats: 2, delay: 150 },
  ],
};
