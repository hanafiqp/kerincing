// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sleeping-bag", label: "Sleeping bag", group: "Camping", story: "Zips up warm", color: "#FF8A3D",
  body: "cloth", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="bag">
    <path class="sh" d="M24 3 C33 3 38.6 8 38.6 16 L35.6 39 A6 6 0 0 1 29.6 44.6 H18.4 A6 6 0 0 1 12.4 39 L9.4 16 C9.4 8 15 3 24 3 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M24 3 C33 3 38.6 8 38.6 16 L35.6 39 A6 6 0 0 1 29.6 44.6 H18.4 A6 6 0 0 1 12.4 39 L9.4 16 C9.4 8 15 3 24 3 Z" fill="#FF8A3D"/>
    <path d="M20.6 7.4 H27.4 A5 5 0 0 1 32.4 12.4 V13.8 A5 5 0 0 1 27.4 18.8 H20.6 A5 5 0 0 1 15.6 13.8 V12.4 A5 5 0 0 1 20.6 7.4 Z" fill="#ffe5d4"/>
    <path d="M24 24 L24 40" fill="none" stroke="#c16b3a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="bag">
    <path class="gap" d="M24 3 C33 3 38.6 8 38.6 16 L35.6 39 A6 6 0 0 1 29.6 44.6 H18.4 A6 6 0 0 1 12.4 39 L9.4 16 C9.4 8 15 3 24 3 Z"/>
    <path d="M24 3 C33 3 38.6 8 38.6 16 L35.6 39 A6 6 0 0 1 29.6 44.6 H18.4 A6 6 0 0 1 12.4 39 L9.4 16 C9.4 8 15 3 24 3 Z"/>
    <path class="ko" d="M20.6 7.4 H27.4 A5 5 0 0 1 32.4 12.4 V13.8 A5 5 0 0 1 27.4 18.8 H20.6 A5 5 0 0 1 15.6 13.8 V12.4 A5 5 0 0 1 20.6 7.4 Z"/>
    <path class="ko" d="M23.9 24 Q22.6 24 22.6 25.3 L22.6 38.7 Q22.6 40 23.9 40 L24.1 40 Q25.4 40 25.4 38.7 L25.4 25.3 Q25.4 24 24.1 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="bag">
    <path class="s" d="M24 3 C33 3 38.6 8 38.6 16 L35.6 39 A6 6 0 0 1 29.6 44.6 H18.4 A6 6 0 0 1 12.4 39 L9.4 16 C9.4 8 15 3 24 3 Z"/>
    <path class="s lt" d="M20.6 7.4 H27.4 A5 5 0 0 1 32.4 12.4 V13.8 A5 5 0 0 1 27.4 18.8 H20.6 A5 5 0 0 1 15.6 13.8 V12.4 A5 5 0 0 1 20.6 7.4 Z"/>
    <path d="M24 24 L24 40"/>
    </g>
    </g>`,
  pen: { 0: [24.2, 7.4] },
  parts: { all: null, bag: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, material: "zip" },
  ],
};
