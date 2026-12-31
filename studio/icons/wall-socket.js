// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wall-socket", label: "Wall socket", group: "Home things", story: "Waiting for a plug", color: "#FF8A3D",
  body: "plastic", size: 0.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="plate">
    <path class="sh" d="M12 4 H36 A8 8 0 0 1 44 12 V36 A8 8 0 0 1 36 44 H12 A8 8 0 0 1 4 36 V12 A8 8 0 0 1 12 4 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M12 4 H36 A8 8 0 0 1 44 12 V36 A8 8 0 0 1 36 44 H12 A8 8 0 0 1 4 36 V12 A8 8 0 0 1 12 4 Z" fill="#FF8A3D"/>
    <path d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z" fill="#ffe5d4"/>
    <circle cx="18.6" cy="24" r="2.7" fill="#26315C"/>
    <circle cx="29.4" cy="24" r="2.7" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="plate">
    <path class="gap" d="M12 4 H36 A8 8 0 0 1 44 12 V36 A8 8 0 0 1 36 44 H12 A8 8 0 0 1 4 36 V12 A8 8 0 0 1 12 4 Z"/>
    <path d="M12 4 H36 A8 8 0 0 1 44 12 V36 A8 8 0 0 1 36 44 H12 A8 8 0 0 1 4 36 V12 A8 8 0 0 1 12 4 Z"/>
    <path class="ko" d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z"/>
    <circle class="ko" cx="18.6" cy="24" r="2.7"/>
    <circle class="ko" cx="29.4" cy="24" r="2.7"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="plate">
    <path class="s" d="M12 4 H36 A8 8 0 0 1 44 12 V36 A8 8 0 0 1 36 44 H12 A8 8 0 0 1 4 36 V12 A8 8 0 0 1 12 4 Z"/>
    <path class="s lt" d="M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z"/>
    <circle class="dot" cx="18.6" cy="24" r="2.29"/>
    <circle class="dot" cx="29.4" cy="24" r="2.29"/>
    </g>
    </g>`,
  pen: { 0: [38, 7.4] },
  parts: { all: null, plate: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "click" },
  ],
};
