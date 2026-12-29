// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pacifier", label: "Pacifier", group: "Baby", story: "Pops in and out", color: "#FF5C93", accent: "#4A90FF",
  body: "rubber", size: 0.1,
  glass: { front: ["shield"], back: ["ring", "teat"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ring">
    <path class="sh" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z" fill="#4A90FF"/>
    </g>
    <g data-part="shield">
    <path class="sh" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z" fill="#FF5C93"/>
    <circle cx="15.4" cy="23" r="1.8" fill="#fff"/>
    <circle cx="32.6" cy="23" r="1.8" fill="#fff"/>
    </g>
    <g data-part="teat">
    <path class="sh" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z" fill="#FF8A3D"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ring">
    <path class="gap" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    <path d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    </g>
    <g data-part="shield">
    <path class="gap" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <path d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <circle class="ko" cx="15.4" cy="23" r="1.8"/>
    <circle class="ko" cx="32.6" cy="23" r="1.8"/>
    </g>
    <g data-part="teat">
    <path class="gap" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    <path d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ring">
    <path class="s ac" d="M14.6 35.4 A9.4 9.4 0 1 0 33.4 35.4 A9.4 9.4 0 1 0 14.6 35.4 Z M24 30.8 A4.6 4.6 0 1 1 24 40 A4.6 4.6 0 1 1 24 30.8 Z"/>
    </g>
    <g data-part="shield">
    <path class="s" d="M9 22 C9 16 15 15 24 15 C33 15 39 16 39 22 C39 29 33 32 24 32 C15 32 9 29 9 22 Z"/>
    <circle class="dot" cx="15.4" cy="23" r="1.53"/>
    <circle class="dot" cx="32.6" cy="23" r="1.53"/>
    </g>
    <g data-part="teat">
    <path class="s ac" d="M19 16 C18 12 17 11 17 8.6 A7 6 0 0 1 31 8.6 C31 11 30 12 29 16 Z"/>
    </g>
    </g>`,
  parts: { all: null, ring: "all", shield: "all", teat: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, 3], hold: 50, sfx: "pop" },
  ],
};
