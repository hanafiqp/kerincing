// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camera-circle", label: "Camera circle", group: "Basic circles", story: "Button swells, shutter snaps", color: "#9B6BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M14.34 20.75 Q14.34 18.54 16.55 18.54 L17.91 18.54 Q18.75 18.54 19.21 17.83 L19.97 16.65 Q20.64 15.6 21.9 15.6 L26.1 15.6 Q27.36 15.6 28.03 16.65 L28.79 17.83 Q29.25 18.54 30.09 18.54 L31.45 18.54 Q33.66 18.54 33.66 20.75 L33.66 29.25 Q33.66 31.77 31.14 31.77 L16.86 31.77 Q14.34 31.77 14.34 29.25 Z M20.32 25.05 A3.68 3.68 0 1 0 27.68 25.05 A3.68 3.68 0 1 0 20.32 25.05 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.34 20.75 Q14.34 18.54 16.55 18.54 L17.91 18.54 Q18.75 18.54 19.21 17.83 L19.97 16.65 Q20.64 15.6 21.9 15.6 L26.1 15.6 Q27.36 15.6 28.03 16.65 L28.79 17.83 Q29.25 18.54 30.09 18.54 L31.45 18.54 Q33.66 18.54 33.66 20.75 L33.66 29.25 Q33.66 31.77 31.14 31.77 L16.86 31.77 Q14.34 31.77 14.34 29.25 Z M20.32 25.05 A3.68 3.68 0 1 0 27.68 25.05 A3.68 3.68 0 1 0 20.32 25.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M14.34 20.75 Q14.34 18.54 16.55 18.54 L17.91 18.54 Q18.75 18.54 19.21 17.83 L19.97 16.65 Q20.64 15.6 21.9 15.6 L26.1 15.6 Q27.36 15.6 28.03 16.65 L28.79 17.83 Q29.25 18.54 30.09 18.54 L31.45 18.54 Q33.66 18.54 33.66 20.75 L33.66 29.25 Q33.66 31.77 31.14 31.77 L16.86 31.77 Q14.34 31.77 14.34 29.25 Z"/>
    <path class="s" d="M20.32 25.05 A3.68 3.68 0 1 0 27.68 25.05 A3.68 3.68 0 1 0 20.32 25.05 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "shutter", delay: 150 },
  ],
};
