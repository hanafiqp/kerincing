// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-polar", label: "Chart polar", group: "Charts", story: "Slices reach out", color: "#FF5C93", accent: "#FFBE2E",
  body: "ui", size: 0.6,
  glass: { front: ["a"], back: ["b", "c", "d"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M25.6 22.4 V4.6 A1.6 1.6 0 0 1 27.4 3 A18.6 18.6 0 0 1 44.4 20.6 A1.6 1.6 0 0 1 42.8 22.4 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M25.6 22.4 V4.6 A1.6 1.6 0 0 1 27.4 3 A18.6 18.6 0 0 1 44.4 20.6 A1.6 1.6 0 0 1 42.8 22.4 Z" fill="#FF5C93"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M25.6 25.6 H38 A1.6 1.6 0 0 1 39.6 27.4 A14 14 0 0 1 27.4 39.6 A1.6 1.6 0 0 1 25.6 38 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M25.6 25.6 H38 A1.6 1.6 0 0 1 39.6 27.4 A14 14 0 0 1 27.4 39.6 A1.6 1.6 0 0 1 25.6 38 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M22.4 25.6 V42.6 A1.6 1.6 0 0 1 20.6 44.2 A20 20 0 0 1 4 27.4 A1.6 1.6 0 0 1 5.6 25.6 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M22.4 25.6 V42.6 A1.6 1.6 0 0 1 20.6 44.2 A20 20 0 0 1 4 27.4 A1.6 1.6 0 0 1 5.6 25.6 Z" fill="#16B8C4"/>
    </g>
    <g data-part="d">
    <path class="sh" d="M22.4 22.4 H13 A1.6 1.6 0 0 1 11.4 20.6 A11.4 11.4 0 0 1 20.6 11.4 A1.6 1.6 0 0 1 22.4 13 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M22.4 22.4 H13 A1.6 1.6 0 0 1 11.4 20.6 A11.4 11.4 0 0 1 20.6 11.4 A1.6 1.6 0 0 1 22.4 13 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M25.6 22.4 V4.6 A1.6 1.6 0 0 1 27.4 3 A18.6 18.6 0 0 1 44.4 20.6 A1.6 1.6 0 0 1 42.8 22.4 Z"/>
    <path d="M25.6 22.4 V4.6 A1.6 1.6 0 0 1 27.4 3 A18.6 18.6 0 0 1 44.4 20.6 A1.6 1.6 0 0 1 42.8 22.4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M25.6 25.6 H38 A1.6 1.6 0 0 1 39.6 27.4 A14 14 0 0 1 27.4 39.6 A1.6 1.6 0 0 1 25.6 38 Z"/>
    <path d="M25.6 25.6 H38 A1.6 1.6 0 0 1 39.6 27.4 A14 14 0 0 1 27.4 39.6 A1.6 1.6 0 0 1 25.6 38 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M22.4 25.6 V42.6 A1.6 1.6 0 0 1 20.6 44.2 A20 20 0 0 1 4 27.4 A1.6 1.6 0 0 1 5.6 25.6 Z"/>
    <path d="M22.4 25.6 V42.6 A1.6 1.6 0 0 1 20.6 44.2 A20 20 0 0 1 4 27.4 A1.6 1.6 0 0 1 5.6 25.6 Z"/>
    </g>
    <g data-part="d">
    <path class="gap" d="M22.4 22.4 H13 A1.6 1.6 0 0 1 11.4 20.6 A11.4 11.4 0 0 1 20.6 11.4 A1.6 1.6 0 0 1 22.4 13 Z"/>
    <path d="M22.4 22.4 H13 A1.6 1.6 0 0 1 11.4 20.6 A11.4 11.4 0 0 1 20.6 11.4 A1.6 1.6 0 0 1 22.4 13 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M25.6 22.4 V4.6 A1.6 1.6 0 0 1 27.4 3 A18.6 18.6 0 0 1 44.4 20.6 A1.6 1.6 0 0 1 42.8 22.4 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M25.6 25.6 H38 A1.6 1.6 0 0 1 39.6 27.4 A14 14 0 0 1 27.4 39.6 A1.6 1.6 0 0 1 25.6 38 Z"/>
    </g>
    <g data-part="c">
    <path class="s ac" d="M22.4 25.6 V42.6 A1.6 1.6 0 0 1 20.6 44.2 A20 20 0 0 1 4 27.4 A1.6 1.6 0 0 1 5.6 25.6 Z"/>
    </g>
    <g data-part="d">
    <path class="s ac" d="M22.4 22.4 H13 A1.6 1.6 0 0 1 11.4 20.6 A11.4 11.4 0 0 1 20.6 11.4 A1.6 1.6 0 0 1 22.4 13 Z"/>
    </g>`,
  pen: { 0: [31.4, 6.2], 2: [21.8, 6.2] },
  parts: { a: null, b: null, c: null, d: null },
  motion: [
    { verb: "slide", part: "a", by: [2.4, -2.4], hold: 50, sfx: "loop" },
    { verb: "slide", part: "b", by: [2.4, 2.4], hold: 50, sfx: "none", delay: 70 },
    { verb: "slide", part: "c", by: [-2.4, 2.4], hold: 50, sfx: "none", delay: 140 },
    { verb: "slide", part: "d", by: [-2.4, -2.4], hold: 50, sfx: "none", delay: 210 },
  ],
};
