// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "crown-square", label: "Crown square", group: "Things on a square", story: "Button presses, crown is raised", color: "#FFAE1F",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M15.57 19.33 Q15.44 18.42 16.09 19.07 L19.7 22.68 Q20.09 23.07 20.37 22.59 L23.46 16.99 Q24 16 24.54 16.99 L27.63 22.59 Q27.91 23.07 28.3 22.68 L31.91 19.07 Q32.56 18.42 32.43 19.33 L30.94 29.23 Q30.7 30.88 29.02 30.88 L18.98 30.88 Q17.3 30.88 17.06 29.23 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.57 19.33 Q15.44 18.42 16.09 19.07 L19.7 22.68 Q20.09 23.07 20.37 22.59 L23.46 16.99 Q24 16 24.54 16.99 L27.63 22.59 Q27.91 23.07 28.3 22.68 L31.91 19.07 Q32.56 18.42 32.43 19.33 L30.94 29.23 Q30.7 30.88 29.02 30.88 L18.98 30.88 Q17.3 30.88 17.06 29.23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M15.57 19.33 Q15.44 18.42 16.09 19.07 L19.7 22.68 Q20.09 23.07 20.37 22.59 L23.46 16.99 Q24 16 24.54 16.99 L27.63 22.59 Q27.91 23.07 28.3 22.68 L31.91 19.07 Q32.56 18.42 32.43 19.33 L30.94 29.23 Q30.7 30.88 29.02 30.88 L18.98 30.88 Q17.3 30.88 17.06 29.23 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "brass", delay: 150 },
  ],
};
