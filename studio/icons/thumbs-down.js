// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "thumbs-down", label: "Thumbs down", group: "Hands", story: "Thumb drops", color: "#FFB067", accent: "#FF5263",
  body: "creature", size: 0.5,
  glass: { front: ["hand"], back: ["cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cuff">
    <path class="sh" d="M7 28 L10.6 28 A3 3 0 0 0 13.6 25 L13.6 6.6 A3 3 0 0 0 10.6 3.6 L7 3.6 A3 3 0 0 0 4 6.6 L4 25 A3 3 0 0 0 7 28 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M7 28 L10.6 28 A3 3 0 0 0 13.6 25 L13.6 6.6 A3 3 0 0 0 10.6 3.6 L7 3.6 A3 3 0 0 0 4 6.6 L4 25 A3 3 0 0 0 7 28 Z" fill="#FF5263"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M16.4 26.4 C20.6 30.6 22.4 35.6 22.8 41 A4.5 4.5 0 0 0 31.6 40.4 C31.6 36.4 30.6 33 29.4 30 L39 30 A4.6 4.6 0 0 0 43.4 24.6 L40.2 8.6 A5.4 5.4 0 0 0 34.8 4.4 L20 4.4 A3.6 3.6 0 0 0 16.4 8 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M16.4 26.4 C20.6 30.6 22.4 35.6 22.8 41 A4.5 4.5 0 0 0 31.6 40.4 C31.6 36.4 30.6 33 29.4 30 L39 30 A4.6 4.6 0 0 0 43.4 24.6 L40.2 8.6 A5.4 5.4 0 0 0 34.8 4.4 L20 4.4 A3.6 3.6 0 0 0 16.4 8 Z" fill="#FFB067"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cuff">
    <path class="gap" d="M7 28 L10.6 28 A3 3 0 0 0 13.6 25 L13.6 6.6 A3 3 0 0 0 10.6 3.6 L7 3.6 A3 3 0 0 0 4 6.6 L4 25 A3 3 0 0 0 7 28 Z"/>
    <path d="M7 28 L10.6 28 A3 3 0 0 0 13.6 25 L13.6 6.6 A3 3 0 0 0 10.6 3.6 L7 3.6 A3 3 0 0 0 4 6.6 L4 25 A3 3 0 0 0 7 28 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M16.4 26.4 C20.6 30.6 22.4 35.6 22.8 41 A4.5 4.5 0 0 0 31.6 40.4 C31.6 36.4 30.6 33 29.4 30 L39 30 A4.6 4.6 0 0 0 43.4 24.6 L40.2 8.6 A5.4 5.4 0 0 0 34.8 4.4 L20 4.4 A3.6 3.6 0 0 0 16.4 8 Z"/>
    <path d="M16.4 26.4 C20.6 30.6 22.4 35.6 22.8 41 A4.5 4.5 0 0 0 31.6 40.4 C31.6 36.4 30.6 33 29.4 30 L39 30 A4.6 4.6 0 0 0 43.4 24.6 L40.2 8.6 A5.4 5.4 0 0 0 34.8 4.4 L20 4.4 A3.6 3.6 0 0 0 16.4 8 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cuff">
    <path class="s ac" d="M7 28 L10.6 28 A3 3 0 0 0 13.6 25 L13.6 6.6 A3 3 0 0 0 10.6 3.6 L7 3.6 A3 3 0 0 0 4 6.6 L4 25 A3 3 0 0 0 7 28 Z"/>
    </g>
    <g data-part="hand">
    <path class="s" d="M16.4 26.4 C20.6 30.6 22.4 35.6 22.8 41 A4.5 4.5 0 0 0 31.6 40.4 C31.6 36.4 30.6 33 29.4 30 L39 30 A4.6 4.6 0 0 0 43.4 24.6 L40.2 8.6 A5.4 5.4 0 0 0 34.8 4.4 L20 4.4 A3.6 3.6 0 0 0 16.4 8 Z"/>
    </g>
    </g>`,
  pen: { 1: [63.8, 7.4] },
  parts: { all: null, cuff: "all", hand: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [12, 6], amp: 10, cycles: 2, tone: "none", sfx: "deny" },
  ],
};
