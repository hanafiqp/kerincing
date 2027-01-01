// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tree-map-pin", label: "Tree map pin", group: "Plant & pet actions", story: "Branches sway, pin lands", color: "#4DB85C", accent: "#FF5263", accent2: "#B97A45",
  body: "plant", size: 4,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path d="M19.5 44 Q22 40 22 35 V28 H26 V35 Q26 40 28.5 44 Z" fill="#B97A45"/>
    <path class="dt" d="M24 42 V36" stroke="#94592A" stroke-width="1.4" stroke-linecap="round"/>
    <g data-part="crown">
    <path class="sh" d="M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z" fill="#329A42" transform="translate(0 1.6)"/>
    <path d="M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z" fill="#4DB85C"/>
    <path class="hl" d="M14 15 A7 7 0 0 1 19 10" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.8" stroke-linecap="round"/>
    <path class="dt" d="M31 25.5 A6 6 0 0 0 35.5 20" fill="none" stroke="#329A42" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <path data-part="leaf" d="M31 36 C32 30 38 28.5 43.5 29.5 C43 36 37 39 31 36 Z" fill="#329A42" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M19.5 44 Q22 40 22 35 V28 H26 V35 Q26 40 28.5 44 Z"/>
    <g data-part="crown">
    <path class="gap" d="M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z"/>
    <path d="M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z"/>
    </g>
    <path data-part="leaf" d="M31 36 C32 30 38 28.5 43.5 29.5 C43 36 37 39 31 36 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s a2" d="M19.5 44 Q22 40 22 35 V28 H26 V35 Q26 40 28.5 44 Z"/>
    <g data-part="crown">
    <path class="s" d="M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z"/>
    <path class="dt" d="M31 25.5 A6 6 0 0 0 35.5 20"/>
    </g>
    <path data-part="leaf" class="s" d="M31 36 C32 30 38 28.5 43.5 29.5 C43 36 37 39 31 36 Z" opacity="0"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z"/>
    <path class="s" d="M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  pen: { 1: [57.2, 7.4], 3: "M41.6 29.38 L37.62 33.15 L31.98 34.25" },
  parts: { base: null, crown: "base", leaf: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "wind", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
