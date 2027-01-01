// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ufo", label: "UFO", group: "Space", story: "Hovers, then beams down", color: "#8B7BFF", accent: "#5FD0F5",
  body: "metal", size: 2.2,
  glass: { front: ["dish"], back: ["beam", "dome"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="beam">
    <path class="sh" d="M17 27 H31 L38.4 43.4 A1.6 1.6 0 0 1 37 45 H11 A1.6 1.6 0 0 1 9.6 43.4 Z" fill="#c1a151" transform="translate(0 1.6)"/>
    <path d="M17 27 H31 L38.4 43.4 A1.6 1.6 0 0 1 37 45 H11 A1.6 1.6 0 0 1 9.6 43.4 Z" fill="#FFD35C"/>
    </g>
    <g data-part="dome">
    <path class="sh" d="M13 18 A11 11 0 0 1 35 18 Z" fill="#4a9fc2" transform="translate(0 1.6)"/>
    <path d="M13 18 A11 11 0 0 1 35 18 Z" fill="#5FD0F5"/>
    </g>
    <g data-part="dish">
    <path class="sh" d="M24 13.6 C35.4 13.6 45 17.4 45 21.8 C45 26.2 35.4 30 24 30 C12.6 30 3 26.2 3 21.8 C3 17.4 12.6 13.6 24 13.6 Z" fill="#6b60c9" transform="translate(0 1.6)"/>
    <path d="M24 13.6 C35.4 13.6 45 17.4 45 21.8 C45 26.2 35.4 30 24 30 C12.6 30 3 26.2 3 21.8 C3 17.4 12.6 13.6 24 13.6 Z" fill="#8B7BFF"/>
    <circle cx="12" cy="22" r="2" fill="#fff"/>
    <circle cx="24" cy="24.6" r="2" fill="#fff"/>
    <circle cx="36" cy="22" r="2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="beam">
    <path class="gap" d="M17 27 H31 L38.4 43.4 A1.6 1.6 0 0 1 37 45 H11 A1.6 1.6 0 0 1 9.6 43.4 Z"/>
    <path d="M17 27 H31 L38.4 43.4 A1.6 1.6 0 0 1 37 45 H11 A1.6 1.6 0 0 1 9.6 43.4 Z"/>
    </g>
    <g data-part="dome">
    <path class="gap" d="M13 18 A11 11 0 0 1 35 18 Z"/>
    <path d="M13 18 A11 11 0 0 1 35 18 Z"/>
    </g>
    <g data-part="dish">
    <path class="gap" d="M24 13.6 C35.4 13.6 45 17.4 45 21.8 C45 26.2 35.4 30 24 30 C12.6 30 3 26.2 3 21.8 C3 17.4 12.6 13.6 24 13.6 Z"/>
    <path d="M24 13.6 C35.4 13.6 45 17.4 45 21.8 C45 26.2 35.4 30 24 30 C12.6 30 3 26.2 3 21.8 C3 17.4 12.6 13.6 24 13.6 Z"/>
    <circle class="ko" cx="12" cy="22" r="2"/>
    <circle class="ko" cx="24" cy="24.6" r="2"/>
    <circle class="ko" cx="36" cy="22" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="beam">
    <path class="s ac" d="M17 27 H31 L38.4 43.4 A1.6 1.6 0 0 1 37 45 H11 A1.6 1.6 0 0 1 9.6 43.4 Z"/>
    </g>
    <g data-part="dome">
    <path class="s ac" d="M13 18 A11 11 0 0 1 35 18 Z"/>
    </g>
    <g data-part="dish">
    <path class="s" d="M24 13.6 C35.4 13.6 45 17.4 45 21.8 C45 26.2 35.4 30 24 30 C12.6 30 3 26.2 3 21.8 C3 17.4 12.6 13.6 24 13.6 Z"/>
    <circle class="dot" cx="12" cy="22" r="1.7"/>
    <circle class="dot" cx="24" cy="24.6" r="1.7"/>
    <circle class="dot" cx="36" cy="22" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: [23.6, 6.2], 2: [26.6, 6.8] },
  parts: { all: null, beam: "all", dome: "all", dish: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -3.4], hold: 160, sfx: "reed" },
    { verb: "pop", part: "beam", scale: 1.1, sfx: "none", origin: "50% 0%", delay: 200 },
  ],
};
