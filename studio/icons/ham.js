// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ham", label: "Ham", group: "Food", story: "Carved thin", color: "#FF5C93",
  body: "food", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ham">
    <path class="sh" d="M20 6 C33 4 44 12 44 24 C44 36 33 43.4 21 41 C10 39 4 31 4 23 C4 14 10 7.6 20 6 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M20 6 C33 4 44 12 44 24 C44 36 33 43.4 21 41 C10 39 4 31 4 23 C4 14 10 7.6 20 6 Z" fill="#FF5C93"/>
    <path d="M9.6 23.4 A8.4 8.4 0 1 0 26.4 23.4 A8.4 8.4 0 1 0 9.6 23.4 Z" fill="#ffdbe7"/>
    </g>
    <g data-part="bone">
    <circle cx="18" cy="23.4" r="3.4" fill="#c14979"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ham">
    <path class="gap" d="M20 6 C33 4 44 12 44 24 C44 36 33 43.4 21 41 C10 39 4 31 4 23 C4 14 10 7.6 20 6 Z"/>
    <path d="M20 6 C33 4 44 12 44 24 C44 36 33 43.4 21 41 C10 39 4 31 4 23 C4 14 10 7.6 20 6 Z"/>
    <path class="ko" d="M9.6 23.4 A8.4 8.4 0 1 0 26.4 23.4 A8.4 8.4 0 1 0 9.6 23.4 Z"/>
    </g>
    <g data-part="bone">
    <circle class="ko" cx="18" cy="23.4" r="3.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ham">
    <path class="s" d="M20 6 C33 4 44 12 44 24 C44 36 33 43.4 21 41 C10 39 4 31 4 23 C4 14 10 7.6 20 6 Z"/>
    <path class="s lt" d="M9.6 23.4 A8.4 8.4 0 1 0 26.4 23.4 A8.4 8.4 0 1 0 9.6 23.4 Z"/>
    </g>
    <g data-part="bone">
    <circle class="dot" cx="18" cy="23.4" r="2.89"/>
    </g>
    </g>`,
  pen: { 0: [19.4, 7.4] },
  parts: { all: null, ham: "all", bone: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 24], amp: 7, cycles: 2, tone: "none", sfx: "chop" },
  ],
};
