// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-edit", label: "Layers edit", group: "Lists & layers", story: "Sheets lift, pencil scribbles", color: "#10B981", accent: "#FF8F4A", accent2: "#7FE0B8",
  body: "paper", size: 1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#D9D2BF" transform="translate(0 1.6)"/>
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z" fill="#FFF8E8"/>
    <g data-part="middle">
    <path class="sh" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#4FBF92" transform="translate(0 1.6)"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z" fill="#7FE0B8"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#0A8A60" transform="translate(0 1.6)"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z" fill="#10B981"/>
    <path class="hl" d="M14 13 L22 9" stroke="#fff" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round" fill="none"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#c16f43" transform="translate(0 1.1)"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z" fill="#FF8F4A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="gap" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    <path d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    <path d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="ko" d="M35.95 29.72 A.9 .9 0 0 1 37.23 28.44 L41.76 32.97 A.9 .9 0 0 1 40.48 34.25 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s lt" d="M21.35 25.4 Q24 24 26.65 25.4 L40.35 32.6 Q43 34 40.35 35.4 L26.65 42.6 Q24 44 21.35 42.6 L7.65 35.4 Q5 34 7.65 32.6 Z"/>
    <g data-part="middle">
    <path class="s a2" d="M21.35 15.4 Q24 14 26.65 15.4 L40.35 22.6 Q43 24 40.35 25.4 L26.65 32.6 Q24 34 21.35 32.6 L7.65 25.4 Q5 24 7.65 22.6 Z"/>
    </g>
    <g data-part="top">
    <path class="s" d="M21.35 5.4 Q24 4 26.65 5.4 L40.35 12.6 Q43 14 40.35 15.4 L26.65 22.6 Q24 24 21.35 22.6 L7.65 15.4 Q5 14 7.65 12.6 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M28.53 41.67 L28.95 36.44 L38.43 26.96 Q39.98 25.41 41.54 26.96 L43.24 28.66 Q44.79 30.22 43.24 31.77 L33.76 41.25 Z"/>
    <path class="dt" d="M28.95 36.44 L33.76 41.25"/>
    </g>`,
  pen: { 1: [41, 6.2], 2: [12.2, 6.2] },
  parts: { base: null, middle: "base", top: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "swoosh", part: "top" },
    { verb: "ring", part: "mark", pivot: [41.6, 28.6], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
