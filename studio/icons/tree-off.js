// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tree-off", label: "Tree off", group: "Plant & pet actions", story: "Branches sway, line strikes it out", color: "#4DB85C", accent: "#FF5263", accent2: "#B97A45",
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
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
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
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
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
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 1: [57.2, 7.4], 3: "M41.6 29.38 L37.62 33.15 L31.98 34.25", 4: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, crown: "base", leaf: "base", mark: null },
  motion: [
    { verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "wind", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
