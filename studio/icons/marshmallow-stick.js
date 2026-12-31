// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "marshmallow-stick", label: "Marshmallow stick", group: "Play & wonders", story: "Golden all round", color: "#A9683A", accent: "#FFB98A",
  body: "wood", size: 0.1,
  glass: { front: ["stick"], back: [], top: ["puffs"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stick">
    <path class="sh" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L38.59 6.59 A2 2 0 0 1 41.41 9.41 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L38.59 6.59 A2 2 0 0 1 41.41 9.41 Z" fill="#A9683A"/>
    </g>
    <g data-part="puffs">
    <path class="sh" d="M36.97 4.99 L40.51 8.53 A4 4 45 0 1 40.51 14.18 L37.68 17.01 A4 4 45 0 1 32.03 17.01 L28.49 13.47 A4 4 45 0 1 28.49 7.82 L31.32 4.99 A4 4 45 0 1 36.97 4.99 Z" fill="#c18e73" transform="translate(0 1.6)"/>
    <path d="M36.97 4.99 L40.51 8.53 A4 4 45 0 1 40.51 14.18 L37.68 17.01 A4 4 45 0 1 32.03 17.01 L28.49 13.47 A4 4 45 0 1 28.49 7.82 L31.32 4.99 A4 4 45 0 1 36.97 4.99 Z" fill="#FFB98A"/>
    <path class="sh" d="M26.97 14.99 L30.51 18.53 A4 4 45 0 1 30.51 24.18 L27.68 27.01 A4 4 45 0 1 22.03 27.01 L18.49 23.47 A4 4 45 0 1 18.49 17.82 L21.32 14.99 A4 4 45 0 1 26.97 14.99 Z" fill="#c18e73" transform="translate(0 1.6)"/>
    <path d="M26.97 14.99 L30.51 18.53 A4 4 45 0 1 30.51 24.18 L27.68 27.01 A4 4 45 0 1 22.03 27.01 L18.49 23.47 A4 4 45 0 1 18.49 17.82 L21.32 14.99 A4 4 45 0 1 26.97 14.99 Z" fill="#FFB98A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stick">
    <path class="gap" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L38.59 6.59 A2 2 0 0 1 41.41 9.41 Z"/>
    <path d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L38.59 6.59 A2 2 0 0 1 41.41 9.41 Z"/>
    </g>
    <g data-part="puffs">
    <path class="gap" d="M36.97 4.99 L40.51 8.53 A4 4 45 0 1 40.51 14.18 L37.68 17.01 A4 4 45 0 1 32.03 17.01 L28.49 13.47 A4 4 45 0 1 28.49 7.82 L31.32 4.99 A4 4 45 0 1 36.97 4.99 Z"/>
    <path d="M36.97 4.99 L40.51 8.53 A4 4 45 0 1 40.51 14.18 L37.68 17.01 A4 4 45 0 1 32.03 17.01 L28.49 13.47 A4 4 45 0 1 28.49 7.82 L31.32 4.99 A4 4 45 0 1 36.97 4.99 Z"/>
    <path class="gap" d="M26.97 14.99 L30.51 18.53 A4 4 45 0 1 30.51 24.18 L27.68 27.01 A4 4 45 0 1 22.03 27.01 L18.49 23.47 A4 4 45 0 1 18.49 17.82 L21.32 14.99 A4 4 45 0 1 26.97 14.99 Z"/>
    <path d="M26.97 14.99 L30.51 18.53 A4 4 45 0 1 30.51 24.18 L27.68 27.01 A4 4 45 0 1 22.03 27.01 L18.49 23.47 A4 4 45 0 1 18.49 17.82 L21.32 14.99 A4 4 45 0 1 26.97 14.99 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stick">
    <path class="s" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L38.59 6.59 A2 2 0 0 1 41.41 9.41 Z"/>
    </g>
    <g data-part="puffs">
    <path class="s ac" d="M36.97 4.99 L40.51 8.53 A4 4 45 0 1 40.51 14.18 L37.68 17.01 A4 4 45 0 1 32.03 17.01 L28.49 13.47 A4 4 45 0 1 28.49 7.82 L31.32 4.99 A4 4 45 0 1 36.97 4.99 Z"/>
    <path class="s ac" d="M26.97 14.99 L30.51 18.53 A4 4 45 0 1 30.51 24.18 L27.68 27.01 A4 4 45 0 1 22.03 27.01 L18.49 23.47 A4 4 45 0 1 18.49 17.82 L21.32 14.99 A4 4 45 0 1 26.97 14.99 Z"/>
    </g>
    </g>`,
  pen: { 0: "M4.65 43.35 L40.35 7.65", 1: [34.4, 6.2], 2: [9.8, 6.2] },
  parts: { all: null, stick: "all", puffs: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [5, 43], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "sizzle" },
  ],
};
