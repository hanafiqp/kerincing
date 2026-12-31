// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "otter", label: "Otter", group: "More animals", story: "Holds on to a shell", color: "#A9743F", accent: "#FF5C93",
  body: "creature", size: 0.4,
  glass: { front: ["otter"], back: ["shell"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shell">
    <path class="sh" d="M17 40 A7 6.6 0 0 1 31 40 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M17 40 A7 6.6 0 0 1 31 40 Z" fill="#FF5C93"/>
    </g>
    <g data-part="otter">
    <path class="sh" d="M24 5 C35 5 41 12 41 22 C41 32 34 38 24 38 C14 38 7 32 7 22 C7 12 13 5 24 5 Z" fill="#815b3b" transform="translate(0 1.6)"/>
    <path d="M24 5 C35 5 41 12 41 22 C41 32 34 38 24 38 C14 38 7 32 7 22 C7 12 13 5 24 5 Z" fill="#A9743F"/>
    <path class="sh" d="M4.4 12 A4 4 0 1 0 12.4 12 A4 4 0 1 0 4.4 12 Z" fill="#815b3b" transform="translate(0 1.6)"/>
    <path d="M4.4 12 A4 4 0 1 0 12.4 12 A4 4 0 1 0 4.4 12 Z" fill="#A9743F"/>
    <path class="sh" d="M35.6 12 A4 4 0 1 0 43.6 12 A4 4 0 1 0 35.6 12 Z" fill="#815b3b" transform="translate(0 1.6)"/>
    <path d="M35.6 12 A4 4 0 1 0 43.6 12 A4 4 0 1 0 35.6 12 Z" fill="#A9743F"/>
    <path d="M24 20 C32 20 35 24 35 28 C35 33 30 35 24 35 C18 35 13 33 13 28 C13 24 16 20 24 20 Z" fill="#ece0d5"/>
    <circle cx="17" cy="17" r="2" fill="#26315C"/>
    <circle cx="31" cy="17" r="2" fill="#26315C"/>
    <circle cx="24" cy="24" r="2.8" fill="#26315C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shell">
    <path class="gap" d="M17 40 A7 6.6 0 0 1 31 40 Z"/>
    <path d="M17 40 A7 6.6 0 0 1 31 40 Z"/>
    </g>
    <g data-part="otter">
    <path class="gap" d="M24 5 C35 5 41 12 41 22 C41 32 34 38 24 38 C14 38 7 32 7 22 C7 12 13 5 24 5 Z"/>
    <path d="M24 5 C35 5 41 12 41 22 C41 32 34 38 24 38 C14 38 7 32 7 22 C7 12 13 5 24 5 Z"/>
    <path class="gap" d="M4.4 12 A4 4 0 1 0 12.4 12 A4 4 0 1 0 4.4 12 Z"/>
    <path d="M4.4 12 A4 4 0 1 0 12.4 12 A4 4 0 1 0 4.4 12 Z"/>
    <path class="gap" d="M35.6 12 A4 4 0 1 0 43.6 12 A4 4 0 1 0 35.6 12 Z"/>
    <path d="M35.6 12 A4 4 0 1 0 43.6 12 A4 4 0 1 0 35.6 12 Z"/>
    <path class="ko" d="M24 20 C32 20 35 24 35 28 C35 33 30 35 24 35 C18 35 13 33 13 28 C13 24 16 20 24 20 Z"/>
    <circle class="ko" cx="17" cy="17" r="2"/>
    <circle class="ko" cx="31" cy="17" r="2"/>
    <circle class="ko" cx="24" cy="24" r="2.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shell">
    <path class="s ac" d="M17 40 A7 6.6 0 0 1 31 40 Z"/>
    </g>
    <g data-part="otter">
    <path class="s" d="M24 5 C35 5 41 12 41 22 C41 32 34 38 24 38 C14 38 7 32 7 22 C7 12 13 5 24 5 Z"/>
    <path class="s" d="M4.4 12 A4 4 0 1 0 12.4 12 A4 4 0 1 0 4.4 12 Z"/>
    <path class="s" d="M35.6 12 A4 4 0 1 0 43.6 12 A4 4 0 1 0 35.6 12 Z"/>
    <path class="s lt" d="M24 20 C32 20 35 24 35 28 C35 33 30 35 24 35 C18 35 13 33 13 28 C13 24 16 20 24 20 Z"/>
    <circle class="dot" cx="17" cy="17" r="1.7"/>
    <circle class="dot" cx="31" cy="17" r="1.7"/>
    <circle class="dot" cx="24" cy="24" r="2.38"/>
    </g>
    </g>`,
  pen: { 1: [0.2, 7.4] },
  parts: { all: null, shell: "all", otter: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 2.6], hold: 50, sfx: "water" },
  ],
};
