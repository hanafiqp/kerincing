// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "refresh-square", label: "Refresh square", group: "Basic squares", story: "Button presses, arrows turn", color: "#16C1C8",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#1494a0" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#16C1C8"/>
    <g data-part="mark">
    <path d="M15.48 19.08 A9.84 9.84 0 0 1 33.36 20.96 L30.62 21.85 A6.96 6.96 0 0 0 17.97 20.52 Z" fill="#ccf1f3"/>
    <path d="M32.52 28.92 A9.84 9.84 0 0 1 14.64 27.04 L17.38 26.15 A6.96 6.96 0 0 0 30.03 27.48 Z" fill="#ccf1f3"/>
    <path d="M28.44 22.39 L35.35 19.87 L31.79 27.15 Z" fill="#ccf1f3"/>
    <path d="M19.56 25.61 L12.65 28.13 L16.21 20.85 Z" fill="#ccf1f3"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.34 19 A10 10 0 0 1 33.51 20.91 L30.47 21.9 A6.8 6.8 0 0 0 18.11 20.6 Z"/>
    <path class="ko" d="M32.66 29 A10 10 0 0 1 14.49 27.09 L17.53 26.1 A6.8 6.8 0 0 0 29.89 27.4 Z"/>
    <path class="ko" d="M28.44 22.39 L35.35 19.87 L31.79 27.15 Z"/>
    <path class="ko" d="M19.56 25.61 L12.65 28.13 L16.21 20.85 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M16.11 21.13 A8.4 8.4 0 0 1 32.38 24.59 M35.96 19.17 L32.38 24.59 L27.9 21.75 M31.89 26.87 A8.4 8.4 0 0 1 15.62 23.41 M12.04 28.83 L15.62 23.41 L20.1 26.25"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "spin", part: "mark", pivot: [24, 24], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
