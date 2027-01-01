// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "bison", label: "Bison", group: "Wild animals", story: "Older than the road", color: "#7A4E33", accent: "#FFE3B0",
  body: "creature", size: 6,
  glass: { front: ["head"], back: ["ears"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ears">
    <path class="sh" d="M13 17 C5 18 2 11 5 4 C7 9 11 10 16 10 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M13 17 C5 18 2 11 5 4 C7 9 11 10 16 10 Z" fill="#FFE3B0"/>
    <path class="sh" d="M35 17 C43 18 46 11 43 4 C41 9 37 10 32 10 Z" fill="#c1ad8f" transform="translate(0 1.6)"/>
    <path d="M35 17 C43 18 46 11 43 4 C41 9 37 10 32 10 Z" fill="#FFE3B0"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M24 6 C34 6 41 13 41 22 C41 27 37 28 36 33 C35 40 30 45 24 45 C18 45 13 40 12 33 C11 28 7 27 7 22 C7 13 14 6 24 6 Z" fill="#5e3f32" transform="translate(0 1.6)"/>
    <path d="M24 6 C34 6 41 13 41 22 C41 27 37 28 36 33 C35 40 30 45 24 45 C18 45 13 40 12 33 C11 28 7 27 7 22 C7 13 14 6 24 6 Z" fill="#7A4E33"/>
    <path d="M18 13 L21 16 L24 13 L27 16 L30 13" fill="none" stroke="#FFE3B0" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="24" r="2" fill="#FFE3B0"/>
    <circle cx="32" cy="24" r="2" fill="#FFE3B0"/>
    <circle cx="20" cy="36.6" r="1.8" fill="#FFE3B0"/>
    <circle cx="28" cy="36.6" r="1.8" fill="#FFE3B0"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ears">
    <path class="gap" d="M13 17 C5 18 2 11 5 4 C7 9 11 10 16 10 Z"/>
    <path d="M13 17 C5 18 2 11 5 4 C7 9 11 10 16 10 Z"/>
    <path class="gap" d="M35 17 C43 18 46 11 43 4 C41 9 37 10 32 10 Z"/>
    <path d="M35 17 C43 18 46 11 43 4 C41 9 37 10 32 10 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M24 6 C34 6 41 13 41 22 C41 27 37 28 36 33 C35 40 30 45 24 45 C18 45 13 40 12 33 C11 28 7 27 7 22 C7 13 14 6 24 6 Z"/>
    <path d="M24 6 C34 6 41 13 41 22 C41 27 37 28 36 33 C35 40 30 45 24 45 C18 45 13 40 12 33 C11 28 7 27 7 22 C7 13 14 6 24 6 Z"/>
    <path class="ko" d="M17.92 13.08 Q16.93 14.07 17.92 15.06 L20.43 17.57 Q21 18.14 21.57 17.57 L23.43 15.7 Q24 15.14 24.57 15.7 L26.43 17.57 Q27 18.14 27.57 17.57 L30.08 15.06 Q31.07 14.07 30.08 13.08 L29.9 12.9 Q28.93 11.93 27.97 12.9 L27.57 13.3 Q27 13.86 26.43 13.3 L24.57 11.43 Q24 10.86 23.43 11.43 L21.57 13.3 Q21 13.86 20.43 13.3 L20.03 12.9 Q19.07 11.93 18.1 12.9 Z"/>
    <circle class="ko" cx="16" cy="24" r="2"/>
    <circle class="ko" cx="32" cy="24" r="2"/>
    <circle class="ko" cx="20" cy="36.6" r="1.8"/>
    <circle class="ko" cx="28" cy="36.6" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ears">
    <path class="s ac" d="M13 17 C5 18 2 11 5 4 C7 9 11 10 16 10 Z"/>
    <path class="s ac" d="M35 17 C43 18 46 11 43 4 C41 9 37 10 32 10 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M24 6 C34 6 41 13 41 22 C41 27 37 28 36 33 C35 40 30 45 24 45 C18 45 13 40 12 33 C11 28 7 27 7 22 C7 13 14 6 24 6 Z"/>
    <path d="M18 13 L21 16 L24 13 L27 16 L30 13"/>
    <circle class="dot" cx="16" cy="24" r="1.7"/>
    <circle class="dot" cx="32" cy="24" r="1.7"/>
    <circle class="dot" cx="20" cy="36.6" r="1.53"/>
    <circle class="dot" cx="28" cy="36.6" r="1.53"/>
    </g>
    </g>`,
  pen: { 2: [27.8, 7.4] },
  parts: { all: null, ears: "all", head: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "boot" },
  ],
};
