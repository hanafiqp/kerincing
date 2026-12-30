// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "thumbs-up", label: "Thumbs up", group: "Hands", story: "Thumb pops up", color: "#FFB067", accent: "#5B7CFF",
  body: "creature", size: 0.5,
  glass: { front: ["hand"], back: ["cuff"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="cuff">
    <path class="sh" d="M7 20 H10.6 A3 3 0 0 1 13.6 23 V41.4 A3 3 0 0 1 10.6 44.4 H7 A3 3 0 0 1 4 41.4 V23 A3 3 0 0 1 7 20 Z" fill="#4861c9" transform="translate(0 1.6)"/>
    <path d="M7 20 H10.6 A3 3 0 0 1 13.6 23 V41.4 A3 3 0 0 1 10.6 44.4 H7 A3 3 0 0 1 4 41.4 V23 A3 3 0 0 1 7 20 Z" fill="#5B7CFF"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M16.4 21.6 C20.6 17.4 22.4 12.4 22.8 7 A4.5 4.5 0 0 1 31.6 7.6 C31.6 11.6 30.6 15 29.4 18 H39 A4.6 4.6 0 0 1 43.4 23.4 L40.2 39.4 A5.4 5.4 0 0 1 34.8 43.6 H20 A3.6 3.6 0 0 1 16.4 40 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M16.4 21.6 C20.6 17.4 22.4 12.4 22.8 7 A4.5 4.5 0 0 1 31.6 7.6 C31.6 11.6 30.6 15 29.4 18 H39 A4.6 4.6 0 0 1 43.4 23.4 L40.2 39.4 A5.4 5.4 0 0 1 34.8 43.6 H20 A3.6 3.6 0 0 1 16.4 40 Z" fill="#FFB067"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="cuff">
    <path class="gap" d="M7 20 H10.6 A3 3 0 0 1 13.6 23 V41.4 A3 3 0 0 1 10.6 44.4 H7 A3 3 0 0 1 4 41.4 V23 A3 3 0 0 1 7 20 Z"/>
    <path d="M7 20 H10.6 A3 3 0 0 1 13.6 23 V41.4 A3 3 0 0 1 10.6 44.4 H7 A3 3 0 0 1 4 41.4 V23 A3 3 0 0 1 7 20 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M16.4 21.6 C20.6 17.4 22.4 12.4 22.8 7 A4.5 4.5 0 0 1 31.6 7.6 C31.6 11.6 30.6 15 29.4 18 H39 A4.6 4.6 0 0 1 43.4 23.4 L40.2 39.4 A5.4 5.4 0 0 1 34.8 43.6 H20 A3.6 3.6 0 0 1 16.4 40 Z"/>
    <path d="M16.4 21.6 C20.6 17.4 22.4 12.4 22.8 7 A4.5 4.5 0 0 1 31.6 7.6 C31.6 11.6 30.6 15 29.4 18 H39 A4.6 4.6 0 0 1 43.4 23.4 L40.2 39.4 A5.4 5.4 0 0 1 34.8 43.6 H20 A3.6 3.6 0 0 1 16.4 40 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="cuff">
    <path class="s ac" d="M7 20 H10.6 A3 3 0 0 1 13.6 23 V41.4 A3 3 0 0 1 10.6 44.4 H7 A3 3 0 0 1 4 41.4 V23 A3 3 0 0 1 7 20 Z"/>
    </g>
    <g data-part="hand">
    <path class="s" d="M16.4 21.6 C20.6 17.4 22.4 12.4 22.8 7 A4.5 4.5 0 0 1 31.6 7.6 C31.6 11.6 30.6 15 29.4 18 H39 A4.6 4.6 0 0 1 43.4 23.4 L40.2 39.4 A5.4 5.4 0 0 1 34.8 43.6 H20 A3.6 3.6 0 0 1 16.4 40 Z"/>
    </g>
    </g>`,
  pen: { 1: [41, 7.4] },
  parts: { all: null, cuff: "all", hand: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [12, 42], amp: 10, cycles: 2, tone: "none", sfx: "cheer" },
  ],
};
