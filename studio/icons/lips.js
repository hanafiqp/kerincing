// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "lips", label: "Lips", group: "Body", story: "Blows a kiss", color: "#FF3F6E", accent: "#E02A5C",
  body: "creature", size: 0.3,
  glass: { front: ["low"], back: ["top"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="low">
    <path class="sh" d="M3.6 23 C10 26 17 27.4 24 27.4 C31 27.4 38 26 44.4 23 C40 34.6 33 39.6 24 39.6 C15 39.6 8 34.6 3.6 23 Z" fill="#c1345e" transform="translate(0 1.6)"/>
    <path d="M3.6 23 C10 26 17 27.4 24 27.4 C31 27.4 38 26 44.4 23 C40 34.6 33 39.6 24 39.6 C15 39.6 8 34.6 3.6 23 Z" fill="#FF3F6E"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M3.6 21.4 C9 15.4 13.4 10 17.4 10 C20 10 22 11.6 24 13 C26 11.6 28 10 30.6 10 C34.6 10 39 15.4 44.4 21.4 C37 23.6 31 24.4 24 24.4 C17 24.4 11 23.6 3.6 21.4 Z" fill="#aa2451" transform="translate(0 1.6)"/>
    <path d="M3.6 21.4 C9 15.4 13.4 10 17.4 10 C20 10 22 11.6 24 13 C26 11.6 28 10 30.6 10 C34.6 10 39 15.4 44.4 21.4 C37 23.6 31 24.4 24 24.4 C17 24.4 11 23.6 3.6 21.4 Z" fill="#E02A5C"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="low">
    <path class="gap" d="M3.6 23 C10 26 17 27.4 24 27.4 C31 27.4 38 26 44.4 23 C40 34.6 33 39.6 24 39.6 C15 39.6 8 34.6 3.6 23 Z"/>
    <path d="M3.6 23 C10 26 17 27.4 24 27.4 C31 27.4 38 26 44.4 23 C40 34.6 33 39.6 24 39.6 C15 39.6 8 34.6 3.6 23 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M3.6 21.4 C9 15.4 13.4 10 17.4 10 C20 10 22 11.6 24 13 C26 11.6 28 10 30.6 10 C34.6 10 39 15.4 44.4 21.4 C37 23.6 31 24.4 24 24.4 C17 24.4 11 23.6 3.6 21.4 Z"/>
    <path d="M3.6 21.4 C9 15.4 13.4 10 17.4 10 C20 10 22 11.6 24 13 C26 11.6 28 10 30.6 10 C34.6 10 39 15.4 44.4 21.4 C37 23.6 31 24.4 24 24.4 C17 24.4 11 23.6 3.6 21.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="low">
    <path class="s" d="M3.6 23 C10 26 17 27.4 24 27.4 C31 27.4 38 26 44.4 23 C40 34.6 33 39.6 24 39.6 C15 39.6 8 34.6 3.6 23 Z"/>
    </g>
    <g data-part="top">
    <path class="s ac" d="M3.6 21.4 C9 15.4 13.4 10 17.4 10 C20 10 22 11.6 24 13 C26 11.6 28 10 30.6 10 C34.6 10 39 15.4 44.4 21.4 C37 23.6 31 24.4 24 24.4 C17 24.4 11 23.6 3.6 21.4 Z"/>
    </g>
    </g>`,
  pen: { 0: [48.2, 6.9], 1: [38.6, 6.6] },
  parts: { all: null, low: "all", top: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "pop" },
    { verb: "pop", part: "all", scale: 1.1, sfx: "none" },
  ],
};
