// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camera-square", label: "Camera square", group: "Basic squares", story: "Button presses, shutter snaps", color: "#9B6BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#7754c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#9B6BFF"/>
    <g data-part="mark">
    <path d="M14.8 20.9 Q14.8 18.8 16.9 18.8 L18.2 18.8 Q19 18.8 19.44 18.12 L20.16 17 Q20.8 16 22 16 L26 16 Q27.2 16 27.84 17 L28.56 18.12 Q29 18.8 29.8 18.8 L31.1 18.8 Q33.2 18.8 33.2 20.9 L33.2 29 Q33.2 31.4 30.8 31.4 L17.2 31.4 Q14.8 31.4 14.8 29 Z M20.5 25 A3.5 3.5 0 1 0 27.5 25 A3.5 3.5 0 1 0 20.5 25 Z" fill="#e9deff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.8 20.9 Q14.8 18.8 16.9 18.8 L18.2 18.8 Q19 18.8 19.44 18.12 L20.16 17 Q20.8 16 22 16 L26 16 Q27.2 16 27.84 17 L28.56 18.12 Q29 18.8 29.8 18.8 L31.1 18.8 Q33.2 18.8 33.2 20.9 L33.2 29 Q33.2 31.4 30.8 31.4 L17.2 31.4 Q14.8 31.4 14.8 29 Z M20.5 25 A3.5 3.5 0 1 0 27.5 25 A3.5 3.5 0 1 0 20.5 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.8 20.9 Q14.8 18.8 16.9 18.8 L18.2 18.8 Q19 18.8 19.44 18.12 L20.16 17 Q20.8 16 22 16 L26 16 Q27.2 16 27.84 17 L28.56 18.12 Q29 18.8 29.8 18.8 L31.1 18.8 Q33.2 18.8 33.2 20.9 L33.2 29 Q33.2 31.4 30.8 31.4 L17.2 31.4 Q14.8 31.4 14.8 29 Z"/>
    <path class="s" d="M20.5 25 A3.5 3.5 0 1 0 27.5 25 A3.5 3.5 0 1 0 20.5 25 Z"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "shutter", delay: 150 },
  ],
};
