// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "life-buoy", label: "Life buoy", group: "Beach & sea", story: "Thrown to help", color: "#FF5263",
  body: "rubber", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="ring">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 15.4 A8.6 8.6 0 1 1 24 32.6 A8.6 8.6 0 1 1 24 15.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 15.4 A8.6 8.6 0 1 1 24 32.6 A8.6 8.6 0 1 1 24 15.4 Z" fill="#FF5263"/>
    <path d="M40.37 34.23 A19.3 19.3 0 0 1 34.23 40.37 L29.14 32.23 A9.7 9.7 0 0 0 32.23 29.14 Z" fill="#ffd9dd"/>
    <path d="M13.77 40.37 A19.3 19.3 0 0 1 7.63 34.23 L15.77 29.14 A9.7 9.7 0 0 0 18.86 32.23 Z" fill="#ffd9dd"/>
    <path d="M7.63 13.77 A19.3 19.3 0 0 1 13.77 7.63 L18.86 15.77 A9.7 9.7 0 0 0 15.77 18.86 Z" fill="#ffd9dd"/>
    <path d="M34.23 7.63 A19.3 19.3 0 0 1 40.37 13.77 L32.23 18.86 A9.7 9.7 0 0 0 29.14 15.77 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="ring">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 15.4 A8.6 8.6 0 1 1 24 32.6 A8.6 8.6 0 1 1 24 15.4 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 15.4 A8.6 8.6 0 1 1 24 32.6 A8.6 8.6 0 1 1 24 15.4 Z"/>
    <path class="ko" d="M40.37 34.23 A19.3 19.3 0 0 1 34.23 40.37 L29.14 32.23 A9.7 9.7 0 0 0 32.23 29.14 Z"/>
    <path class="ko" d="M13.77 40.37 A19.3 19.3 0 0 1 7.63 34.23 L15.77 29.14 A9.7 9.7 0 0 0 18.86 32.23 Z"/>
    <path class="ko" d="M7.63 13.77 A19.3 19.3 0 0 1 13.77 7.63 L18.86 15.77 A9.7 9.7 0 0 0 15.77 18.86 Z"/>
    <path class="ko" d="M34.23 7.63 A19.3 19.3 0 0 1 40.37 13.77 L32.23 18.86 A9.7 9.7 0 0 0 29.14 15.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="ring">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z M24 15.4 A8.6 8.6 0 1 1 24 32.6 A8.6 8.6 0 1 1 24 15.4 Z"/>
    <path class="s lt" d="M40.37 34.23 A19.3 19.3 0 0 1 34.23 40.37 L29.14 32.23 A9.7 9.7 0 0 0 32.23 29.14 Z"/>
    <path class="s lt" d="M13.77 40.37 A19.3 19.3 0 0 1 7.63 34.23 L15.77 29.14 A9.7 9.7 0 0 0 18.86 32.23 Z"/>
    <path class="s lt" d="M7.63 13.77 A19.3 19.3 0 0 1 13.77 7.63 L18.86 15.77 A9.7 9.7 0 0 0 15.77 18.86 Z"/>
    <path class="s lt" d="M34.23 7.63 A19.3 19.3 0 0 1 40.37 13.77 L32.23 18.86 A9.7 9.7 0 0 0 29.14 15.77 Z"/>
    </g>
    </g>`,
  pen: { 1: "M36.3 31.68 A14.5 14.5 0 0 1 31.68 36.3", 2: "M16.32 36.3 A14.5 14.5 0 0 1 11.7 31.68", 3: "M11.7 16.32 A14.5 14.5 0 0 1 16.32 11.7", 4: "M31.68 11.7 A14.5 14.5 0 0 1 36.3 16.32" },
  parts: { all: null, ring: "all" },
  motion: [
    { verb: "spin", part: "all", pivot: [24, 24], turns: 0.5, duration: 800, sfx: "whistle" },
  ],
};
