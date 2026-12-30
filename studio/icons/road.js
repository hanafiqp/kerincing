// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "road", label: "Road", group: "Parks & fairs", story: "Lines rush by", color: "#7C8DB5",
  body: "stone", size: 3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="road">
    <path class="sh" d="M17 5 H31 L44 41 A2.4 2.4 0 0 1 41.6 44 H6.4 A2.4 2.4 0 0 1 4 41 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M17 5 H31 L44 41 A2.4 2.4 0 0 1 41.6 44 H6.4 A2.4 2.4 0 0 1 4 41 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="lines">
    <path d="M24 9 L24 13.6 M24 20 L24 27 M24 34 L24 40.4" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="road">
    <path class="gap" d="M17 5 H31 L44 41 A2.4 2.4 0 0 1 41.6 44 H6.4 A2.4 2.4 0 0 1 4 41 Z"/>
    <path d="M17 5 H31 L44 41 A2.4 2.4 0 0 1 41.6 44 H6.4 A2.4 2.4 0 0 1 4 41 Z"/>
    </g>
    <g data-part="lines">
    <path class="ko" d="M23.85 9 Q21.95 9 21.95 10.9 L21.95 11.7 Q21.95 13.6 23.85 13.6 L24.15 13.6 Q26.05 13.6 26.05 11.7 L26.05 10.9 Q26.05 9 24.15 9 Z"/>
    <path class="ko" d="M23.85 20 Q21.95 20 21.95 21.9 L21.95 25.1 Q21.95 27 23.85 27 L24.15 27 Q26.05 27 26.05 25.1 L26.05 21.9 Q26.05 20 24.15 20 Z"/>
    <path class="ko" d="M23.85 34 Q21.95 34 21.95 35.9 L21.95 38.5 Q21.95 40.4 23.85 40.4 L24.15 40.4 Q26.05 40.4 26.05 38.5 L26.05 35.9 Q26.05 34 24.15 34 Z"/>
    </g>`,
  line: `
    <g data-part="road">
    <path class="s" d="M17 5 H31 L44 41 A2.4 2.4 0 0 1 41.6 44 H6.4 A2.4 2.4 0 0 1 4 41 Z"/>
    </g>
    <g data-part="lines">
    <path d="M24 9 L24 13.6 M24 20 L24 27 M24 34 L24 40.4"/>
    </g>`,
  pen: { 0: [23, 7.4] },
  parts: { road: null, lines: null },
  motion: [
    { verb: "slide", part: "lines", by: [0, 3], hold: 50, sfx: "engine" },
  ],
};
