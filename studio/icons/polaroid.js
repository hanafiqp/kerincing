// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "polaroid", label: "Polaroid", group: "Photo & video", story: "Fades in", color: "#16B8C4", accent: "#FFBE2E",
  body: "paper", size: 0.1,
  glass: { front: ["photo"], top: ["sun", "hill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="photo">
    <path class="sh" d="M9.6 3.6 H38.4 A3.6 3.6 0 0 1 42 7.2 V40.8 A3.6 3.6 0 0 1 38.4 44.4 H9.6 A3.6 3.6 0 0 1 6 40.8 V7.2 A3.6 3.6 0 0 1 9.6 3.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M9.6 3.6 H38.4 A3.6 3.6 0 0 1 42 7.2 V40.8 A3.6 3.6 0 0 1 38.4 44.4 H9.6 A3.6 3.6 0 0 1 6 40.8 V7.2 A3.6 3.6 0 0 1 9.6 3.6 Z" fill="#16B8C4"/>
    <path d="M12.2 8.4 H35.8 A1.6 1.6 0 0 1 37.4 10 V30.8 A1.6 1.6 0 0 1 35.8 32.4 H12.2 A1.6 1.6 0 0 1 10.6 30.8 V10 A1.6 1.6 0 0 1 12.2 8.4 Z" fill="#cceff2"/>
    </g>
    <g data-part="sun">
    <path class="sh" d="M26.4 16 A3.6 3.6 0 1 0 33.6 16 A3.6 3.6 0 1 0 26.4 16 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M26.4 16 A3.6 3.6 0 1 0 33.6 16 A3.6 3.6 0 1 0 26.4 16 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="hill">
    <path class="sh" d="M10.6 28 L18 19 L24 26 L28 22 L37.4 31 V32.4 H10.6 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10.6 28 L18 19 L24 26 L28 22 L37.4 31 V32.4 H10.6 Z" fill="#2FC274"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="photo">
    <path class="gap" d="M9.6 3.6 H38.4 A3.6 3.6 0 0 1 42 7.2 V40.8 A3.6 3.6 0 0 1 38.4 44.4 H9.6 A3.6 3.6 0 0 1 6 40.8 V7.2 A3.6 3.6 0 0 1 9.6 3.6 Z"/>
    <path d="M9.6 3.6 H38.4 A3.6 3.6 0 0 1 42 7.2 V40.8 A3.6 3.6 0 0 1 38.4 44.4 H9.6 A3.6 3.6 0 0 1 6 40.8 V7.2 A3.6 3.6 0 0 1 9.6 3.6 Z"/>
    <path class="ko" d="M12.2 8.4 H35.8 A1.6 1.6 0 0 1 37.4 10 V30.8 A1.6 1.6 0 0 1 35.8 32.4 H12.2 A1.6 1.6 0 0 1 10.6 30.8 V10 A1.6 1.6 0 0 1 12.2 8.4 Z"/>
    </g>
    <g data-part="sun">
    <path class="gap" d="M26.4 16 A3.6 3.6 0 1 0 33.6 16 A3.6 3.6 0 1 0 26.4 16 Z"/>
    <path d="M26.4 16 A3.6 3.6 0 1 0 33.6 16 A3.6 3.6 0 1 0 26.4 16 Z"/>
    </g>
    <g data-part="hill">
    <path class="gap" d="M10.6 28 L18 19 L24 26 L28 22 L37.4 31 V32.4 H10.6 Z"/>
    <path d="M10.6 28 L18 19 L24 26 L28 22 L37.4 31 V32.4 H10.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="photo">
    <path class="s" d="M9.6 3.6 H38.4 A3.6 3.6 0 0 1 42 7.2 V40.8 A3.6 3.6 0 0 1 38.4 44.4 H9.6 A3.6 3.6 0 0 1 6 40.8 V7.2 A3.6 3.6 0 0 1 9.6 3.6 Z"/>
    <path class="s lt" d="M12.2 8.4 H35.8 A1.6 1.6 0 0 1 37.4 10 V30.8 A1.6 1.6 0 0 1 35.8 32.4 H12.2 A1.6 1.6 0 0 1 10.6 30.8 V10 A1.6 1.6 0 0 1 12.2 8.4 Z"/>
    </g>
    <g data-part="sun">
    <path class="s ac" d="M26.4 16 A3.6 3.6 0 1 0 33.6 16 A3.6 3.6 0 1 0 26.4 16 Z"/>
    </g>
    <g data-part="hill">
    <path class="s ac" d="M10.6 28 L18 19 L24 26 L28 22 L37.4 31 V32.4 H10.6 Z"/>
    </g>
    </g>`,
  pen: { 0: [36.2, 7.4] },
  parts: { all: null, photo: "all", sun: "all", hill: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 44], style: "rattle", amp: 8, cycles: 3, tone: "none", sfx: "shutter" },
  ],
};
