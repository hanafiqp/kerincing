// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pill-pack", label: "Pill pack", group: "Medicine", story: "Pops one out", color: "#16B8C4",
  body: "metal", size: 0.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pack">
    <path class="sh" d="M14 3.6 H34 A5 5 0 0 1 39 8.6 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V8.6 A5 5 0 0 1 14 3.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M14 3.6 H34 A5 5 0 0 1 39 8.6 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V8.6 A5 5 0 0 1 14 3.6 Z" fill="#16B8C4"/>
    <path d="M13.2 13 A3.8 3.8 0 1 0 20.8 13 A3.8 3.8 0 1 0 13.2 13 Z" fill="#fff"/>
    <path d="M27.2 13 A3.8 3.8 0 1 0 34.8 13 A3.8 3.8 0 1 0 27.2 13 Z" fill="#fff"/>
    <path d="M13.2 24 A3.8 3.8 0 1 0 20.8 24 A3.8 3.8 0 1 0 13.2 24 Z" fill="#fff"/>
    <path d="M27.2 24 A3.8 3.8 0 1 0 34.8 24 A3.8 3.8 0 1 0 27.2 24 Z" fill="#fff"/>
    <path d="M13.2 35 A3.8 3.8 0 1 0 20.8 35 A3.8 3.8 0 1 0 13.2 35 Z" fill="#fff"/>
    <path d="M27.2 35 A3.8 3.8 0 1 0 34.8 35 A3.8 3.8 0 1 0 27.2 35 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pack">
    <path class="gap" d="M14 3.6 H34 A5 5 0 0 1 39 8.6 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V8.6 A5 5 0 0 1 14 3.6 Z"/>
    <path d="M14 3.6 H34 A5 5 0 0 1 39 8.6 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V8.6 A5 5 0 0 1 14 3.6 Z"/>
    <path class="ko" d="M13.2 13 A3.8 3.8 0 1 0 20.8 13 A3.8 3.8 0 1 0 13.2 13 Z"/>
    <path class="ko" d="M27.2 13 A3.8 3.8 0 1 0 34.8 13 A3.8 3.8 0 1 0 27.2 13 Z"/>
    <path class="ko" d="M13.2 24 A3.8 3.8 0 1 0 20.8 24 A3.8 3.8 0 1 0 13.2 24 Z"/>
    <path class="ko" d="M27.2 24 A3.8 3.8 0 1 0 34.8 24 A3.8 3.8 0 1 0 27.2 24 Z"/>
    <path class="ko" d="M13.2 35 A3.8 3.8 0 1 0 20.8 35 A3.8 3.8 0 1 0 13.2 35 Z"/>
    <path class="ko" d="M27.2 35 A3.8 3.8 0 1 0 34.8 35 A3.8 3.8 0 1 0 27.2 35 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pack">
    <path class="s" d="M14 3.6 H34 A5 5 0 0 1 39 8.6 V39.4 A5 5 0 0 1 34 44.4 H14 A5 5 0 0 1 9 39.4 V8.6 A5 5 0 0 1 14 3.6 Z"/>
    <path class="s lt" d="M13.2 13 A3.8 3.8 0 1 0 20.8 13 A3.8 3.8 0 1 0 13.2 13 Z"/>
    <path class="s lt" d="M27.2 13 A3.8 3.8 0 1 0 34.8 13 A3.8 3.8 0 1 0 27.2 13 Z"/>
    <path class="s lt" d="M13.2 24 A3.8 3.8 0 1 0 20.8 24 A3.8 3.8 0 1 0 13.2 24 Z"/>
    <path class="s lt" d="M27.2 24 A3.8 3.8 0 1 0 34.8 24 A3.8 3.8 0 1 0 27.2 24 Z"/>
    <path class="s lt" d="M13.2 35 A3.8 3.8 0 1 0 20.8 35 A3.8 3.8 0 1 0 13.2 35 Z"/>
    <path class="s lt" d="M27.2 35 A3.8 3.8 0 1 0 34.8 35 A3.8 3.8 0 1 0 27.2 35 Z"/>
    </g>
    </g>`,
  pen: { 0: [29.6, 7.4] },
  parts: { all: null, pack: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "pop" },
  ],
};
