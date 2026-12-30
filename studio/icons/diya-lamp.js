// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "diya-lamp", label: "Diya lamp", group: "Holidays", story: "A small steady flame", color: "#FF8A3D", accent: "#FFBE2E",
  body: "ceramic", size: 0.3,
  glass: { front: ["lamp"], back: ["flame"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="flame">
    <path class="sh" d="M24 3 C30 9 33 14 31 19 C29 24 19 24 17 19 C15 14 18 9 24 3 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M24 3 C30 9 33 14 31 19 C29 24 19 24 17 19 C15 14 18 9 24 3 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="lamp">
    <path class="sh" d="M3 25 C10 28 38 28 45 25 C44 36 36 43 24 43 C12 43 4 36 3 25 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3 25 C10 28 38 28 45 25 C44 36 36 43 24 43 C12 43 4 36 3 25 Z" fill="#FF8A3D"/>
    <circle cx="15" cy="34" r="2" fill="#fff"/>
    <circle cx="24" cy="36" r="2" fill="#fff"/>
    <circle cx="33" cy="34" r="2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="flame">
    <path class="gap" d="M24 3 C30 9 33 14 31 19 C29 24 19 24 17 19 C15 14 18 9 24 3 Z"/>
    <path d="M24 3 C30 9 33 14 31 19 C29 24 19 24 17 19 C15 14 18 9 24 3 Z"/>
    </g>
    <g data-part="lamp">
    <path class="gap" d="M3 25 C10 28 38 28 45 25 C44 36 36 43 24 43 C12 43 4 36 3 25 Z"/>
    <path d="M3 25 C10 28 38 28 45 25 C44 36 36 43 24 43 C12 43 4 36 3 25 Z"/>
    <circle class="ko" cx="15" cy="34" r="2"/>
    <circle class="ko" cx="24" cy="36" r="2"/>
    <circle class="ko" cx="33" cy="34" r="2"/>
    </g>`,
  line: `
    <g data-part="flame">
    <path class="s ac" d="M24 3 C30 9 33 14 31 19 C29 24 19 24 17 19 C15 14 18 9 24 3 Z"/>
    </g>
    <g data-part="lamp">
    <path class="s" d="M3 25 C10 28 38 28 45 25 C44 36 36 43 24 43 C12 43 4 36 3 25 Z"/>
    <circle class="dot" cx="15" cy="34" r="1.7"/>
    <circle class="dot" cx="24" cy="36" r="1.7"/>
    <circle class="dot" cx="33" cy="34" r="1.7"/>
    </g>`,
  pen: { 1: [33.2, 7.2] },
  parts: { flame: null, lamp: null },
  motion: [
    { verb: "pop", part: "flame", scale: 1.16, sfx: "fire", beats: 2 },
  ],
};
