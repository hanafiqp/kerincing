// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "baby-onesie", label: "Baby onesie", group: "Clothing", story: "Snaps shut", color: "#16B8C4",
  body: "cloth", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="onesie">
    <path class="sh" d="M16 5 C18 11 30 11 32 5 L43 11 L40 21 L35 20 V32 C31 33 28 37 28 42 H20 C20 37 17 33 13 32 V20 L8 21 L5 11 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M16 5 C18 11 30 11 32 5 L43 11 L40 21 L35 20 V32 C31 33 28 37 28 42 H20 C20 37 17 33 13 32 V20 L8 21 L5 11 Z" fill="#16B8C4"/>
    <path d="M24 27.7 C20.77 25.42 17.35 22.76 17.35 19.72 C17.35 15.73 22.29 14.97 24 18.58 C25.71 14.97 30.65 15.73 30.65 19.72 C30.65 22.76 27.23 25.42 24 27.7 Z" fill="#cceff2"/>
    <path d="M21 38.4 L27 38.4" fill="none" stroke="#148d9e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="onesie">
    <path class="gap" d="M16 5 C18 11 30 11 32 5 L43 11 L40 21 L35 20 V32 C31 33 28 37 28 42 H20 C20 37 17 33 13 32 V20 L8 21 L5 11 Z"/>
    <path d="M16 5 C18 11 30 11 32 5 L43 11 L40 21 L35 20 V32 C31 33 28 37 28 42 H20 C20 37 17 33 13 32 V20 L8 21 L5 11 Z"/>
    <path class="ko" d="M24 27.7 C20.77 25.42 17.35 22.76 17.35 19.72 C17.35 15.73 22.29 14.97 24 18.58 C25.71 14.97 30.65 15.73 30.65 19.72 C30.65 22.76 27.23 25.42 24 27.7 Z"/>
    <path class="ko" d="M21 38.5 Q21 39.8 22.3 39.8 L25.7 39.8 Q27 39.8 27 38.5 L27 38.3 Q27 37 25.7 37 L22.3 37 Q21 37 21 38.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="onesie">
    <path class="s" d="M16 5 C18 11 30 11 32 5 L43 11 L40 21 L35 20 V32 C31 33 28 37 28 42 H20 C20 37 17 33 13 32 V20 L8 21 L5 11 Z"/>
    <path class="s lt" d="M24 27.7 C20.77 25.42 17.35 22.76 17.35 19.72 C17.35 15.73 22.29 14.97 24 18.58 C25.71 14.97 30.65 15.73 30.65 19.72 C30.65 22.76 27.23 25.42 24 27.7 Z"/>
    <path d="M21 38.4 L27 38.4"/>
    </g>
    </g>`,
  pen: { 0: [22.4, 7.4] },
  parts: { all: null, onesie: "all" },
  motion: [
    { verb: "slide", part: "all", by: [0, -2.4], hold: 50, sfx: "click" },
  ],
};
