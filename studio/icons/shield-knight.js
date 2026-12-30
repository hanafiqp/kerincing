// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-knight", label: "Shield knight", group: "Games & toys", story: "Takes the blow", color: "#4A90FF", accent: "#FFBE2E",
  body: "metal", size: 3,
  glass: { front: ["shield"], back: ["stud"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="shield">
    <path class="sh" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z" fill="#4A90FF"/>
    <path d="M24 8.6 V39.6 C16 36 11 30 11 22 V12.8 Z" fill="#d7e7ff"/>
    </g>
    <g data-part="stud">
    <path class="sh" d="M19 22 A5 5 0 1 0 29 22 A5 5 0 1 0 19 22 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M19 22 A5 5 0 1 0 29 22 A5 5 0 1 0 19 22 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="shield">
    <path class="gap" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    <path d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    <path class="ko" d="M24 8.6 V39.6 C16 36 11 30 11 22 V12.8 Z"/>
    </g>
    <g data-part="stud">
    <path class="gap" d="M19 22 A5 5 0 1 0 29 22 A5 5 0 1 0 19 22 Z"/>
    <path d="M19 22 A5 5 0 1 0 29 22 A5 5 0 1 0 19 22 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="shield">
    <path class="s" d="M24 3 L42 9 V22 C42 33 34 41 24 45 C14 41 6 33 6 22 V9 Z"/>
    <path class="s lt" d="M24 8.6 V39.6 C16 36 11 30 11 22 V12.8 Z"/>
    </g>
    <g data-part="stud">
    <path class="s ac" d="M19 22 A5 5 0 1 0 29 22 A5 5 0 1 0 19 22 Z"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4], 1: "M21.85 38.85 L19.38 29.99 Q17.57 23.48 17.52 16.71 L17.46 9.95" },
  parts: { all: null, shield: "all", stud: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.6, sfx: "clink" },
  ],
};
