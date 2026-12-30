// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flask-round", label: "Flask round", group: "Science", story: "Fizzes", color: "#16B8C4",
  body: "glass", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="glass">
    <path class="sh" d="M18.4 3.6 H29.6 A2.4 2.4 0 0 1 29.6 8.4 H29 V15.4 A15 15 0 1 1 19 15.4 V8.4 H18.4 A2.4 2.4 0 0 1 18.4 3.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M18.4 3.6 H29.6 A2.4 2.4 0 0 1 29.6 8.4 H29 V15.4 A15 15 0 1 1 19 15.4 V8.4 H18.4 A2.4 2.4 0 0 1 18.4 3.6 Z" fill="#16B8C4"/>
    <path d="M13.4 28 H34.6 A11 11 0 0 1 13.4 28 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="glass">
    <path class="gap" d="M18.4 3.6 H29.6 A2.4 2.4 0 0 1 29.6 8.4 H29 V15.4 A15 15 0 1 1 19 15.4 V8.4 H18.4 A2.4 2.4 0 0 1 18.4 3.6 Z"/>
    <path d="M18.4 3.6 H29.6 A2.4 2.4 0 0 1 29.6 8.4 H29 V15.4 A15 15 0 1 1 19 15.4 V8.4 H18.4 A2.4 2.4 0 0 1 18.4 3.6 Z"/>
    <path class="ko" d="M13.4 28 H34.6 A11 11 0 0 1 13.4 28 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="glass">
    <path class="s" d="M18.4 3.6 H29.6 A2.4 2.4 0 0 1 29.6 8.4 H29 V15.4 A15 15 0 1 1 19 15.4 V8.4 H18.4 A2.4 2.4 0 0 1 18.4 3.6 Z"/>
    <path class="s lt" d="M13.4 28 H34.6 A11 11 0 0 1 13.4 28 Z"/>
    </g>
    </g>`,
  pen: { 0: [28.4, 7.4] },
  parts: { all: null, glass: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "sizzle" },
  ],
};
