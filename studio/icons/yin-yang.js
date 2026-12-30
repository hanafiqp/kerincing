// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "yin-yang", label: "Yin yang", group: "Gender & unity", story: "Turns, light into dark", color: "#4B5BD6",
  body: "stone", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ring">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#4B5BD6"/>
    <path d="M24 7.4 A8.3 8.3 0 0 1 24 24 A8.3 8.3 0 0 0 24 40.6 A16.6 16.6 0 0 0 24 7.4 Z" fill="#d7dbf6"/>
    <circle cx="24" cy="32.3" r="2.8" fill="#fff"/>
    </g>
    <g data-part="spot">
    <path class="sh" d="M21.2 15.7 A2.8 2.8 0 1 0 26.8 15.7 A2.8 2.8 0 1 0 21.2 15.7 Z" fill="#3c49ab" transform="translate(0 1.6)"/>
    <path d="M21.2 15.7 A2.8 2.8 0 1 0 26.8 15.7 A2.8 2.8 0 1 0 21.2 15.7 Z" fill="#4B5BD6"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ring">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="ko" d="M24 7.4 A8.3 8.3 0 0 1 24 24 A8.3 8.3 0 0 0 24 40.6 A16.6 16.6 0 0 0 24 7.4 Z"/>
    <circle class="ko" cx="24" cy="32.3" r="2.8"/>
    </g>
    <g data-part="spot">
    <path class="gap" d="M21.2 15.7 A2.8 2.8 0 1 0 26.8 15.7 A2.8 2.8 0 1 0 21.2 15.7 Z"/>
    <path d="M21.2 15.7 A2.8 2.8 0 1 0 26.8 15.7 A2.8 2.8 0 1 0 21.2 15.7 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ring">
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path class="s lt" d="M24 7.4 A8.3 8.3 0 0 1 24 24 A8.3 8.3 0 0 0 24 40.6 A16.6 16.6 0 0 0 24 7.4 Z"/>
    <circle class="dot" cx="24" cy="32.3" r="2.38"/>
    </g>
    <g data-part="spot">
    <path class="s" d="M21.2 15.7 A2.8 2.8 0 1 0 26.8 15.7 A2.8 2.8 0 1 0 21.2 15.7 Z"/>
    </g>
    </g>`,
  pen: { 0: [73.4, 7.4] },
  parts: { all: null, ring: "all", spot: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 1, duration: 1200, sfx: "wind" },
  ],
};
