// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nose", label: "Nose", group: "Body", story: "Sniffs", color: "#FFB067",
  body: "creature", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="nose">
    <path class="sh" d="M20 5 A4 4 0 0 1 28 5 C28.4 14 30.4 20 35.4 25 C40 27 42.6 31 41 35.6 C39.4 40 34.4 41.4 31.4 39.4 C29 43 19 43 16.6 39.4 C13.6 41.4 8.6 40 7 35.6 C5.4 31 8 27 12.6 25 C17.6 20 19.6 14 20 5 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M20 5 A4 4 0 0 1 28 5 C28.4 14 30.4 20 35.4 25 C40 27 42.6 31 41 35.6 C39.4 40 34.4 41.4 31.4 39.4 C29 43 19 43 16.6 39.4 C13.6 41.4 8.6 40 7 35.6 C5.4 31 8 27 12.6 25 C17.6 20 19.6 14 20 5 Z" fill="#FFB067"/>
    <circle cx="18.6" cy="34.6" r="2.6" fill="#c18759"/>
    <circle cx="29.4" cy="34.6" r="2.6" fill="#c18759"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="nose">
    <path class="gap" d="M20 5 A4 4 0 0 1 28 5 C28.4 14 30.4 20 35.4 25 C40 27 42.6 31 41 35.6 C39.4 40 34.4 41.4 31.4 39.4 C29 43 19 43 16.6 39.4 C13.6 41.4 8.6 40 7 35.6 C5.4 31 8 27 12.6 25 C17.6 20 19.6 14 20 5 Z"/>
    <path d="M20 5 A4 4 0 0 1 28 5 C28.4 14 30.4 20 35.4 25 C40 27 42.6 31 41 35.6 C39.4 40 34.4 41.4 31.4 39.4 C29 43 19 43 16.6 39.4 C13.6 41.4 8.6 40 7 35.6 C5.4 31 8 27 12.6 25 C17.6 20 19.6 14 20 5 Z"/>
    <circle class="ko" cx="18.6" cy="34.6" r="2.6"/>
    <circle class="ko" cx="29.4" cy="34.6" r="2.6"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="nose">
    <path class="s" d="M20 5 A4 4 0 0 1 28 5 C28.4 14 30.4 20 35.4 25 C40 27 42.6 31 41 35.6 C39.4 40 34.4 41.4 31.4 39.4 C29 43 19 43 16.6 39.4 C13.6 41.4 8.6 40 7 35.6 C5.4 31 8 27 12.6 25 C17.6 20 19.6 14 20 5 Z"/>
    <circle class="dot" cx="18.6" cy="34.6" r="2.21"/>
    <circle class="dot" cx="29.4" cy="34.6" r="2.21"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { all: null, nose: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -2.6], hold: 50, sfx: "steam" },
  ],
};
