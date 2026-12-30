// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "layers-plus", label: "Layers plus", group: "Basic tools", story: "Sheets lift, plus spins in", color: "#10B981", accent: "#5B7CFF", accent2: "#7FE0B8",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#4861c9" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#5B7CFF"/>
    <path d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z" fill="#fff"/>
    <path d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.7 36.05 A1.45 1.45 0 0 1 31.7 33.15 L39.5 33.15 A1.45 1.45 0 0 1 39.5 36.05 Z"/>
    <path class="ko" d="M34.15 30.7 A1.45 1.45 0 0 1 37.05 30.7 L37.05 38.5 A1.45 1.45 0 0 1 34.15 38.5 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.6 L39.5 34.6 M35.6 30.7 L35.6 38.5"/>
    </g>`,
  pen: { 0: [46.4, 6.2], 2: [12.2, 6.2] },
  parts: { base: null, middle: "base", top: "base", mark: null },
  motion: [
    { verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "top" },
    { verb: "spin", part: "mark", pivot: [35.6, 34.6], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
