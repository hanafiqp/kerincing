// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ice-lolly-duo", label: "Ice lolly duo", group: "More food", story: "One for you", color: "#FF5C93", accent: "#C98A3A",
  body: "food", size: 0.1,
  glass: { front: ["ice"], back: ["sticks"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="sticks">
    <path class="sh" d="M14 33 H15 A2 2 0 0 1 17 35 V42.4 A2 2 0 0 1 15 44.4 H14 A2 2 0 0 1 12 42.4 V35 A2 2 0 0 1 14 33 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M14 33 H15 A2 2 0 0 1 17 35 V42.4 A2 2 0 0 1 15 44.4 H14 A2 2 0 0 1 12 42.4 V35 A2 2 0 0 1 14 33 Z" fill="#C98A3A"/>
    <path class="sh" d="M33 33 H34 A2 2 0 0 1 36 35 V42.4 A2 2 0 0 1 34 44.4 H33 A2 2 0 0 1 31 42.4 V35 A2 2 0 0 1 33 33 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M33 33 H34 A2 2 0 0 1 36 35 V42.4 A2 2 0 0 1 34 44.4 H33 A2 2 0 0 1 31 42.4 V35 A2 2 0 0 1 33 33 Z" fill="#C98A3A"/>
    </g>
    <g data-part="ice">
    <path class="sh" d="M13 4 H16 A8 8 0 0 1 24 12 V27 A8 8 0 0 1 16 35 H13 A8 8 0 0 1 5 27 V12 A8 8 0 0 1 13 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M13 4 H16 A8 8 0 0 1 24 12 V27 A8 8 0 0 1 16 35 H13 A8 8 0 0 1 5 27 V12 A8 8 0 0 1 13 4 Z" fill="#FF5C93"/>
    <path class="sh" d="M32 4 H35 A8 8 0 0 1 43 12 V27 A8 8 0 0 1 35 35 H32 A8 8 0 0 1 24 27 V12 A8 8 0 0 1 32 4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M32 4 H35 A8 8 0 0 1 43 12 V27 A8 8 0 0 1 35 35 H32 A8 8 0 0 1 24 27 V12 A8 8 0 0 1 32 4 Z" fill="#FF5C93"/>
    <path d="M11.4 13 L11.4 26 M30.4 13 L30.4 26" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="sticks">
    <path class="gap" d="M14 33 H15 A2 2 0 0 1 17 35 V42.4 A2 2 0 0 1 15 44.4 H14 A2 2 0 0 1 12 42.4 V35 A2 2 0 0 1 14 33 Z"/>
    <path d="M14 33 H15 A2 2 0 0 1 17 35 V42.4 A2 2 0 0 1 15 44.4 H14 A2 2 0 0 1 12 42.4 V35 A2 2 0 0 1 14 33 Z"/>
    <path class="gap" d="M33 33 H34 A2 2 0 0 1 36 35 V42.4 A2 2 0 0 1 34 44.4 H33 A2 2 0 0 1 31 42.4 V35 A2 2 0 0 1 33 33 Z"/>
    <path d="M33 33 H34 A2 2 0 0 1 36 35 V42.4 A2 2 0 0 1 34 44.4 H33 A2 2 0 0 1 31 42.4 V35 A2 2 0 0 1 33 33 Z"/>
    </g>
    <g data-part="ice">
    <path class="gap" d="M13 4 H16 A8 8 0 0 1 24 12 V27 A8 8 0 0 1 16 35 H13 A8 8 0 0 1 5 27 V12 A8 8 0 0 1 13 4 Z"/>
    <path d="M13 4 H16 A8 8 0 0 1 24 12 V27 A8 8 0 0 1 16 35 H13 A8 8 0 0 1 5 27 V12 A8 8 0 0 1 13 4 Z"/>
    <path class="gap" d="M32 4 H35 A8 8 0 0 1 43 12 V27 A8 8 0 0 1 35 35 H32 A8 8 0 0 1 24 27 V12 A8 8 0 0 1 32 4 Z"/>
    <path d="M32 4 H35 A8 8 0 0 1 43 12 V27 A8 8 0 0 1 35 35 H32 A8 8 0 0 1 24 27 V12 A8 8 0 0 1 32 4 Z"/>
    <path class="ko" d="M11.28 13 Q9.78 13 9.78 14.5 L9.78 24.5 Q9.78 26 11.28 26 L11.52 26 Q13.02 26 13.02 24.5 L13.02 14.5 Q13.02 13 11.52 13 Z"/>
    <path class="ko" d="M30.28 13 Q28.78 13 28.78 14.5 L28.78 24.5 Q28.78 26 30.28 26 L30.52 26 Q32.02 26 32.02 24.5 L32.02 14.5 Q32.02 13 30.52 13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="sticks">
    <path class="s ac" d="M14 33 H15 A2 2 0 0 1 17 35 V42.4 A2 2 0 0 1 15 44.4 H14 A2 2 0 0 1 12 42.4 V35 A2 2 0 0 1 14 33 Z"/>
    <path class="s ac" d="M33 33 H34 A2 2 0 0 1 36 35 V42.4 A2 2 0 0 1 34 44.4 H33 A2 2 0 0 1 31 42.4 V35 A2 2 0 0 1 33 33 Z"/>
    </g>
    <g data-part="ice">
    <path class="s" d="M13 4 H16 A8 8 0 0 1 24 12 V27 A8 8 0 0 1 16 35 H13 A8 8 0 0 1 5 27 V12 A8 8 0 0 1 13 4 Z"/>
    <path class="s" d="M32 4 H35 A8 8 0 0 1 43 12 V27 A8 8 0 0 1 35 35 H32 A8 8 0 0 1 24 27 V12 A8 8 0 0 1 32 4 Z"/>
    <path d="M11.4 13 L11.4 26 M30.4 13 L30.4 26"/>
    </g>
    </g>`,
  pen: { 0: "M14.5 34.3 L14.5 43.1", 1: "M33.5 34.3 L33.5 43.1", 2: [0.2, 6.3], 3: [17, 6.3] },
  parts: { all: null, sticks: "all", ice: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "slurp" },
  ],
};
