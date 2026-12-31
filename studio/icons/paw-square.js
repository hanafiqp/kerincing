// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "paw-square", label: "Paw square", group: "Things on a square", story: "Button presses, paw pads", color: "#C98A3A",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#996b37" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#C98A3A"/>
    <g data-part="mark">
    <path d="M15.35 22.7 A2.14 2.14 0 1 0 19.63 22.7 A2.14 2.14 0 1 0 15.35 22.7 Z" fill="#f3e5d4"/>
    <path d="M19.26 18.05 A2.23 2.23 0 1 0 23.72 18.05 A2.23 2.23 0 1 0 19.26 18.05 Z" fill="#f3e5d4"/>
    <path d="M24.28 18.05 A2.23 2.23 0 1 0 28.74 18.05 A2.23 2.23 0 1 0 24.28 18.05 Z" fill="#f3e5d4"/>
    <path d="M28.37 22.7 A2.14 2.14 0 1 0 32.65 22.7 A2.14 2.14 0 1 0 28.37 22.7 Z" fill="#f3e5d4"/>
    <path d="M24 23.07 C26.98 23.07 29.77 27.35 29.77 29.58 A2.79 2.79 0 0 1 26.79 32.37 C25.67 32.37 24.93 31.63 24 31.63 C23.07 31.63 22.33 32.37 21.21 32.37 A2.79 2.79 0 0 1 18.23 29.58 C18.23 27.35 21.02 23.07 24 23.07 Z" fill="#f3e5d4"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.35 22.7 A2.14 2.14 0 1 0 19.63 22.7 A2.14 2.14 0 1 0 15.35 22.7 Z"/>
    <path class="ko" d="M19.26 18.05 A2.23 2.23 0 1 0 23.72 18.05 A2.23 2.23 0 1 0 19.26 18.05 Z"/>
    <path class="ko" d="M24.28 18.05 A2.23 2.23 0 1 0 28.74 18.05 A2.23 2.23 0 1 0 24.28 18.05 Z"/>
    <path class="ko" d="M28.37 22.7 A2.14 2.14 0 1 0 32.65 22.7 A2.14 2.14 0 1 0 28.37 22.7 Z"/>
    <path class="ko" d="M24 23.07 C26.98 23.07 29.77 27.35 29.77 29.58 A2.79 2.79 0 0 1 26.79 32.37 C25.67 32.37 24.93 31.63 24 31.63 C23.07 31.63 22.33 32.37 21.21 32.37 A2.79 2.79 0 0 1 18.23 29.58 C18.23 27.35 21.02 23.07 24 23.07 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 23.07 C26.98 23.07 29.77 27.35 29.77 29.58 A2.79 2.79 0 0 1 26.79 32.37 C25.67 32.37 24.93 31.63 24 31.63 C23.07 31.63 22.33 32.37 21.21 32.37 A2.79 2.79 0 0 1 18.23 29.58 C18.23 27.35 21.02 23.07 24 23.07 Z"/>
    <circle class="dot" cx="17.49" cy="22.7" r="1.71"/>
    <circle class="dot" cx="21.49" cy="18.05" r="1.79"/>
    <circle class="dot" cx="26.51" cy="18.05" r="1.79"/>
    <circle class="dot" cx="30.51" cy="22.7" r="1.71"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "press", depth: 1.8, sfx: "touch", beats: 2, delay: 150 },
  ],
};
