// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "orbit", label: "Orbit", group: "Space", story: "Moon circles its planet", color: "#4C8DFF", accent: "#B4C4E8",
  body: "stone", size: 3,
  glass: { front: ["planet", "moon"], back: ["path"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="path">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 7.6 A16.4 16.4 0 1 1 24 40.4 A16.4 16.4 0 1 1 24 7.6 Z" fill="#8996b8" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 7.6 A16.4 16.4 0 1 1 24 40.4 A16.4 16.4 0 1 1 24 7.6 Z" fill="#B4C4E8"/>
    </g>
    <g data-part="planet">
    <path class="sh" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#3c6ec9" transform="translate(0 1.6)"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z" fill="#4C8DFF"/>
    </g>
    <g data-part="moon">
    <path class="sh" d="M33.4 11.6 A5.6 5.6 0 1 0 44.6 11.6 A5.6 5.6 0 1 0 33.4 11.6 Z" fill="#8996b8" transform="translate(0 1.6)"/>
    <path d="M33.4 11.6 A5.6 5.6 0 1 0 44.6 11.6 A5.6 5.6 0 1 0 33.4 11.6 Z" fill="#B4C4E8"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="path">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 7.6 A16.4 16.4 0 1 1 24 40.4 A16.4 16.4 0 1 1 24 7.6 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 7.6 A16.4 16.4 0 1 1 24 40.4 A16.4 16.4 0 1 1 24 7.6 Z"/>
    </g>
    <g data-part="planet">
    <path class="gap" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    <path d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    </g>
    <g data-part="moon">
    <path class="gap" d="M33.4 11.6 A5.6 5.6 0 1 0 44.6 11.6 A5.6 5.6 0 1 0 33.4 11.6 Z"/>
    <path d="M33.4 11.6 A5.6 5.6 0 1 0 44.6 11.6 A5.6 5.6 0 1 0 33.4 11.6 Z"/>
    </g>`,
  line: `
    <g data-part="path">
    <path class="s ac" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z M24 7.6 A16.4 16.4 0 1 1 24 40.4 A16.4 16.4 0 1 1 24 7.6 Z"/>
    </g>
    <g data-part="planet">
    <path class="s" d="M15 24 A9 9 0 1 0 33 24 A9 9 0 1 0 15 24 Z"/>
    </g>
    <g data-part="moon">
    <path class="s ac" d="M33.4 11.6 A5.6 5.6 0 1 0 44.6 11.6 A5.6 5.6 0 1 0 33.4 11.6 Z"/>
    </g>`,
  parts: { path: null, planet: null, moon: null },
  motion: [
    { verb: "spin", part: "moon", pivot: [24, 24], turns: 1, duration: 1200, sfx: "whistle" },
  ],
};
