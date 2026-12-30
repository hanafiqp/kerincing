// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "code-square", label: "Code square", group: "Basic squares", story: "Button presses, brackets type", color: "#B98CFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#8d6dc9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#B98CFF"/>
    <g data-part="mark">
    <path d="M18.18 15.82 A1.75 1.75 0 0 1 20.7 18.26 L13.98 25.22 A1.75 1.75 0 0 1 11.46 22.78 Z" fill="#f0e6ff"/>
    <path d="M11.46 25.22 A1.75 1.75 0 0 1 13.98 22.78 L20.7 29.74 A1.75 1.75 0 0 1 18.18 32.18 Z" fill="#f0e6ff"/>
    <path d="M27.3 18.26 A1.75 1.75 0 0 1 29.82 15.82 L36.54 22.78 A1.75 1.75 0 0 1 34.02 25.22 Z" fill="#f0e6ff"/>
    <path d="M34.02 22.78 A1.75 1.75 0 0 1 36.54 25.22 L29.82 32.18 A1.75 1.75 0 0 1 27.3 29.74 Z" fill="#f0e6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.18 15.82 A1.75 1.75 0 0 1 20.7 18.26 L13.98 25.22 A1.75 1.75 0 0 1 11.46 22.78 Z"/>
    <path class="ko" d="M11.46 25.22 A1.75 1.75 0 0 1 13.98 22.78 L20.7 29.74 A1.75 1.75 0 0 1 18.18 32.18 Z"/>
    <path class="ko" d="M27.3 18.26 A1.75 1.75 0 0 1 29.82 15.82 L36.54 22.78 A1.75 1.75 0 0 1 34.02 25.22 Z"/>
    <path class="ko" d="M34.02 22.78 A1.75 1.75 0 0 1 36.54 25.22 L29.82 32.18 A1.75 1.75 0 0 1 27.3 29.74 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M19.44 17.04 L12.72 24 L19.44 30.96 M28.56 17.04 L35.28 24 L28.56 30.96"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
