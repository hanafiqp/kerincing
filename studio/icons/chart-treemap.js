// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "chart-treemap", label: "Chart treemap", group: "Charts", story: "Boxes share the space", color: "#2FC274", accent: "#FFBE2E",
  body: "ui", size: 0.8,
  glass: { front: ["a"], back: ["b", "c", "d"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="a">
    <path class="sh" d="M8 4 H21 A4 4 0 0 1 25 8 V40 A4 4 0 0 1 21 44 H8 A4 4 0 0 1 4 40 V8 A4 4 0 0 1 8 4 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M8 4 H21 A4 4 0 0 1 25 8 V40 A4 4 0 0 1 21 44 H8 A4 4 0 0 1 4 40 V8 A4 4 0 0 1 8 4 Z" fill="#2FC274"/>
    </g>
    <g data-part="b">
    <path class="sh" d="M32 4 H40 A4 4 0 0 1 44 8 V18 A4 4 0 0 1 40 22 H32 A4 4 0 0 1 28 18 V8 A4 4 0 0 1 32 4 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M32 4 H40 A4 4 0 0 1 44 8 V18 A4 4 0 0 1 40 22 H32 A4 4 0 0 1 28 18 V8 A4 4 0 0 1 32 4 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="c">
    <path class="sh" d="M31 25 H41 A3 3 0 0 1 44 28 V30.4 A3 3 0 0 1 41 33.4 H31 A3 3 0 0 1 28 30.4 V28 A3 3 0 0 1 31 25 Z" fill="#c14979" transform="translate(0 1.6)"/>
    <path d="M31 25 H41 A3 3 0 0 1 44 28 V30.4 A3 3 0 0 1 41 33.4 H31 A3 3 0 0 1 28 30.4 V28 A3 3 0 0 1 31 25 Z" fill="#FF5C93"/>
    </g>
    <g data-part="d">
    <path class="sh" d="M31 36 H41 A3 3 0 0 1 44 39 V41 A3 3 0 0 1 41 44 H31 A3 3 0 0 1 28 41 V39 A3 3 0 0 1 31 36 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M31 36 H41 A3 3 0 0 1 44 39 V41 A3 3 0 0 1 41 44 H31 A3 3 0 0 1 28 41 V39 A3 3 0 0 1 31 36 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="a">
    <path class="gap" d="M8 4 H21 A4 4 0 0 1 25 8 V40 A4 4 0 0 1 21 44 H8 A4 4 0 0 1 4 40 V8 A4 4 0 0 1 8 4 Z"/>
    <path d="M8 4 H21 A4 4 0 0 1 25 8 V40 A4 4 0 0 1 21 44 H8 A4 4 0 0 1 4 40 V8 A4 4 0 0 1 8 4 Z"/>
    </g>
    <g data-part="b">
    <path class="gap" d="M32 4 H40 A4 4 0 0 1 44 8 V18 A4 4 0 0 1 40 22 H32 A4 4 0 0 1 28 18 V8 A4 4 0 0 1 32 4 Z"/>
    <path d="M32 4 H40 A4 4 0 0 1 44 8 V18 A4 4 0 0 1 40 22 H32 A4 4 0 0 1 28 18 V8 A4 4 0 0 1 32 4 Z"/>
    </g>
    <g data-part="c">
    <path class="gap" d="M31 25 H41 A3 3 0 0 1 44 28 V30.4 A3 3 0 0 1 41 33.4 H31 A3 3 0 0 1 28 30.4 V28 A3 3 0 0 1 31 25 Z"/>
    <path d="M31 25 H41 A3 3 0 0 1 44 28 V30.4 A3 3 0 0 1 41 33.4 H31 A3 3 0 0 1 28 30.4 V28 A3 3 0 0 1 31 25 Z"/>
    </g>
    <g data-part="d">
    <path class="gap" d="M31 36 H41 A3 3 0 0 1 44 39 V41 A3 3 0 0 1 41 44 H31 A3 3 0 0 1 28 41 V39 A3 3 0 0 1 31 36 Z"/>
    <path d="M31 36 H41 A3 3 0 0 1 44 39 V41 A3 3 0 0 1 41 44 H31 A3 3 0 0 1 28 41 V39 A3 3 0 0 1 31 36 Z"/>
    </g>`,
  line: `
    <g data-part="a">
    <path class="s" d="M8 4 H21 A4 4 0 0 1 25 8 V40 A4 4 0 0 1 21 44 H8 A4 4 0 0 1 4 40 V8 A4 4 0 0 1 8 4 Z"/>
    </g>
    <g data-part="b">
    <path class="s ac" d="M32 4 H40 A4 4 0 0 1 44 8 V18 A4 4 0 0 1 40 22 H32 A4 4 0 0 1 28 18 V8 A4 4 0 0 1 32 4 Z"/>
    </g>
    <g data-part="c">
    <path class="s ac" d="M31 25 H41 A3 3 0 0 1 44 28 V30.4 A3 3 0 0 1 41 33.4 H31 A3 3 0 0 1 28 30.4 V28 A3 3 0 0 1 31 25 Z"/>
    </g>
    <g data-part="d">
    <path class="s ac" d="M31 36 H41 A3 3 0 0 1 44 39 V41 A3 3 0 0 1 41 44 H31 A3 3 0 0 1 28 41 V39 A3 3 0 0 1 31 36 Z"/>
    </g>`,
  pen: { 0: [3.8, 7.4] },
  parts: { a: null, b: null, c: null, d: null },
  motion: [
    { verb: "press", part: "a", depth: 1.6, sfx: "dots" },
    { verb: "press", part: "b", depth: 1.6, sfx: "none", delay: 70 },
    { verb: "press", part: "c", depth: 1.6, sfx: "none", delay: 140 },
  ],
};
