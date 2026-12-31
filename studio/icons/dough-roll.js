// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "dough-roll", label: "Dough roll", group: "Kitchen things", story: "Stretches and springs back", color: "#EDB75A", accent: "#C98A3A",
  body: "food", size: 0.8,
  glass: { front: ["dough"], back: ["board"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="board">
    <path class="sh" d="M5.6 37 H42.4 A2.6 2.6 0 0 1 45 39.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V39.6 A2.6 2.6 0 0 1 5.6 37 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M5.6 37 H42.4 A2.6 2.6 0 0 1 45 39.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V39.6 A2.6 2.6 0 0 1 5.6 37 Z" fill="#C98A3A"/>
    </g>
    <g data-part="dough">
    <path class="sh" d="M7 37 C4 26 12 15 25 15 C37 15 44 26 41 37 Z" fill="#b48d4f" transform="translate(0 1.6)"/>
    <path d="M7 37 C4 26 12 15 25 15 C37 15 44 26 41 37 Z" fill="#EDB75A"/>
    <circle cx="18" cy="26" r="1.7" fill="#A9683A"/>
    <circle cx="28" cy="23" r="1.7" fill="#A9683A"/>
    <circle cx="31" cy="31" r="1.7" fill="#A9683A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="board">
    <path class="gap" d="M5.6 37 H42.4 A2.6 2.6 0 0 1 45 39.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V39.6 A2.6 2.6 0 0 1 5.6 37 Z"/>
    <path d="M5.6 37 H42.4 A2.6 2.6 0 0 1 45 39.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V39.6 A2.6 2.6 0 0 1 5.6 37 Z"/>
    </g>
    <g data-part="dough">
    <path class="gap" d="M7 37 C4 26 12 15 25 15 C37 15 44 26 41 37 Z"/>
    <path d="M7 37 C4 26 12 15 25 15 C37 15 44 26 41 37 Z"/>
    <circle class="ko" cx="18" cy="26" r="1.7"/>
    <circle class="ko" cx="28" cy="23" r="1.7"/>
    <circle class="ko" cx="31" cy="31" r="1.7"/>
    </g>`,
  line: `
    <g data-part="board">
    <path class="s ac" d="M5.6 37 H42.4 A2.6 2.6 0 0 1 45 39.6 V41.4 A2.6 2.6 0 0 1 42.4 44 H5.6 A2.6 2.6 0 0 1 3 41.4 V39.6 A2.6 2.6 0 0 1 5.6 37 Z"/>
    </g>
    <g data-part="dough">
    <path class="s" d="M7 37 C4 26 12 15 25 15 C37 15 44 26 41 37 Z"/>
    <circle class="dot" cx="18" cy="26" r="1.44"/>
    <circle class="dot" cx="28" cy="23" r="1.44"/>
    <circle class="dot" cx="31" cy="31" r="1.44"/>
    </g>`,
  pen: { 0: "M4.3 40.5 L43.7 40.5", 1: [43.4, 6.9] },
  parts: { board: null, dough: null },
  motion: [
    { verb: "press", part: "dough", depth: 3, sfx: "squish" },
  ],
};
