// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "submarine", label: "Submarine", group: "Boats", story: "Dives with a ping", color: "#FFBE2E", accent: "#FF8A3D",
  body: "metal", size: 9,
  glass: { front: ["hull"], back: ["fin"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="fin">
    <path class="sh" d="M3 21 L10 27 L3 33 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M3 21 L10 27 L3 33 Z" fill="#FF8A3D"/>
    </g>
    <g data-part="hull">
    <path class="sh" d="M22 7 H30 A2 2 0 0 1 30 11 H27 V16 H33 C40 16 45 21 45 27.4 C45 34 40 39 33 39 H19 C12 39 7 34 7 27.4 C7 21 12 16 19 16 H22 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22 7 H30 A2 2 0 0 1 30 11 H27 V16 H33 C40 16 45 21 45 27.4 C45 34 40 39 33 39 H19 C12 39 7 34 7 27.4 C7 21 12 16 19 16 H22 Z" fill="#FFBE2E"/>
    <circle cx="18" cy="27.4" r="3" fill="#fff"/>
    <circle cx="27" cy="27.4" r="3" fill="#fff"/>
    <circle cx="36" cy="27.4" r="3" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="fin">
    <path class="gap" d="M3 21 L10 27 L3 33 Z"/>
    <path d="M3 21 L10 27 L3 33 Z"/>
    </g>
    <g data-part="hull">
    <path class="gap" d="M22 7 H30 A2 2 0 0 1 30 11 H27 V16 H33 C40 16 45 21 45 27.4 C45 34 40 39 33 39 H19 C12 39 7 34 7 27.4 C7 21 12 16 19 16 H22 Z"/>
    <path d="M22 7 H30 A2 2 0 0 1 30 11 H27 V16 H33 C40 16 45 21 45 27.4 C45 34 40 39 33 39 H19 C12 39 7 34 7 27.4 C7 21 12 16 19 16 H22 Z"/>
    <circle class="ko" cx="18" cy="27.4" r="3"/>
    <circle class="ko" cx="27" cy="27.4" r="3"/>
    <circle class="ko" cx="36" cy="27.4" r="3"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="fin">
    <path class="s ac" d="M3 21 L10 27 L3 33 Z"/>
    </g>
    <g data-part="hull">
    <path class="s" d="M22 7 H30 A2 2 0 0 1 30 11 H27 V16 H33 C40 16 45 21 45 27.4 C45 34 40 39 33 39 H19 C12 39 7 34 7 27.4 C7 21 12 16 19 16 H22 Z"/>
    <circle class="dot" cx="18" cy="27.4" r="2.55"/>
    <circle class="dot" cx="27" cy="27.4" r="2.55"/>
    <circle class="dot" cx="36" cy="27.4" r="2.55"/>
    </g>
    </g>`,
  pen: { 1: [27.8, 7.4] },
  parts: { all: null, fin: "all", hull: "all" },
  motion: [
    { verb: "slide", part: "all", by: [2, 4], hold: 200, sfx: "beep" },
  ],
};
