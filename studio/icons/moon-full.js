// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "moon-full", label: "Moon full", group: "Weather", story: "Shines all night", color: "#FFD35C",
  body: "stone", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="moon">
    <path class="sh" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z" fill="#FFD35C"/>
    <circle cx="17" cy="17" r="4" fill="#D9A72E"/>
    <circle cx="30.6" cy="24.6" r="3.4" fill="#D9A72E"/>
    <circle cx="20" cy="32.6" r="2.8" fill="#D9A72E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="moon">
    <path class="gap" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <circle class="ko" cx="17" cy="17" r="4"/>
    <circle class="ko" cx="30.6" cy="24.6" r="3.4"/>
    <circle class="ko" cx="20" cy="32.6" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="moon">
    <path class="s" d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <circle class="dot" cx="17" cy="17" r="3.4"/>
    <circle class="dot" cx="30.6" cy="24.6" r="2.89"/>
    <circle class="dot" cx="20" cy="32.6" r="2.38"/>
    </g>
    </g>`,
  pen: { 0: [71, 7.4] },
  parts: { all: null, moon: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.08, sfx: "sparkle" },
    { verb: "ring", part: "all", pivot: [24, 24], amp: 6, cycles: 2, tone: "none", sfx: "none" },
  ],
};
