// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "git-rebase", label: "Git rebase", group: "Developer", story: "Moves onto the new base", color: "#2FC274", accent: "#5B6BD6",
  body: "ui", size: 0.4,
  glass: { front: ["branch"], back: ["base", "arrow"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M7.7 9 A2.3 2.3 0 0 1 12.3 9 L12.3 39 A2.3 2.3 0 0 1 7.7 39 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M7.7 9 A2.3 2.3 0 0 1 12.3 9 L12.3 39 A2.3 2.3 0 0 1 7.7 39 Z" fill="#5B6BD6"/>
    <path class="sh" d="M4.6 39 A5.4 5.4 0 1 0 15.4 39 A5.4 5.4 0 1 0 4.6 39 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M4.6 39 A5.4 5.4 0 1 0 15.4 39 A5.4 5.4 0 1 0 4.6 39 Z" fill="#5B6BD6"/>
    <path class="sh" d="M4.6 9 A5.4 5.4 0 1 0 15.4 9 A5.4 5.4 0 1 0 4.6 9 Z" fill="#4854ab" transform="translate(0 1.6)"/>
    <path d="M4.6 9 A5.4 5.4 0 1 0 15.4 9 A5.4 5.4 0 1 0 4.6 9 Z" fill="#5B6BD6"/>
    </g>
    <g data-part="branch">
    <path class="sh" d="M10 26.3 Q10 27.3 11 27.3 L20.81 27.3 Q24.81 27.3 27.93 24.8 L34.66 19.42 Q35.44 18.8 34.81 18.02 L33.19 15.98 Q32.56 15.2 31.78 15.83 L26.32 20.2 Q23.19 22.7 19.19 22.7 L11 22.7 Q10 22.7 10 23.7 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M10 26.3 Q10 27.3 11 27.3 L20.81 27.3 Q24.81 27.3 27.93 24.8 L34.66 19.42 Q35.44 18.8 34.81 18.02 L33.19 15.98 Q32.56 15.2 31.78 15.83 L26.32 20.2 Q23.19 22.7 19.19 22.7 L11 22.7 Q10 22.7 10 23.7 Z" fill="#2FC274"/>
    <path class="sh" d="M30.6 12 A5.4 5.4 0 1 0 41.4 12 A5.4 5.4 0 1 0 30.6 12 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M30.6 12 A5.4 5.4 0 1 0 41.4 12 A5.4 5.4 0 1 0 30.6 12 Z" fill="#2FC274"/>
    </g>
    <g data-part="arrow">
    <path class="sh" d="M33.7 25 A2.3 2.3 0 0 1 38.3 25 L38.3 35 A2.3 2.3 0 0 1 33.7 35 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M33.7 25 A2.3 2.3 0 0 1 38.3 25 L38.3 35 A2.3 2.3 0 0 1 33.7 35 Z" fill="#FF8A3D"/>
    <path class="sh" d="M36.56 40.94 Q36 42 35.44 40.94 L31.16 32.86 Q30.6 31.8 31.8 31.8 L40.2 31.8 Q41.4 31.8 40.84 32.86 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M36.56 40.94 Q36 42 35.44 40.94 L31.16 32.86 Q30.6 31.8 31.8 31.8 L40.2 31.8 Q41.4 31.8 40.84 32.86 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path class="gap" d="M7.7 9 A2.3 2.3 0 0 1 12.3 9 L12.3 39 A2.3 2.3 0 0 1 7.7 39 Z"/>
    <path d="M7.7 9 A2.3 2.3 0 0 1 12.3 9 L12.3 39 A2.3 2.3 0 0 1 7.7 39 Z"/>
    <path class="gap" d="M4.6 39 A5.4 5.4 0 1 0 15.4 39 A5.4 5.4 0 1 0 4.6 39 Z"/>
    <path d="M4.6 39 A5.4 5.4 0 1 0 15.4 39 A5.4 5.4 0 1 0 4.6 39 Z"/>
    <path class="gap" d="M4.6 9 A5.4 5.4 0 1 0 15.4 9 A5.4 5.4 0 1 0 4.6 9 Z"/>
    <path d="M4.6 9 A5.4 5.4 0 1 0 15.4 9 A5.4 5.4 0 1 0 4.6 9 Z"/>
    </g>
    <g data-part="branch">
    <path class="gap" d="M10 26.3 Q10 27.3 11 27.3 L20.81 27.3 Q24.81 27.3 27.93 24.8 L34.66 19.42 Q35.44 18.8 34.81 18.02 L33.19 15.98 Q32.56 15.2 31.78 15.83 L26.32 20.2 Q23.19 22.7 19.19 22.7 L11 22.7 Q10 22.7 10 23.7 Z"/>
    <path d="M10 26.3 Q10 27.3 11 27.3 L20.81 27.3 Q24.81 27.3 27.93 24.8 L34.66 19.42 Q35.44 18.8 34.81 18.02 L33.19 15.98 Q32.56 15.2 31.78 15.83 L26.32 20.2 Q23.19 22.7 19.19 22.7 L11 22.7 Q10 22.7 10 23.7 Z"/>
    <path class="gap" d="M30.6 12 A5.4 5.4 0 1 0 41.4 12 A5.4 5.4 0 1 0 30.6 12 Z"/>
    <path d="M30.6 12 A5.4 5.4 0 1 0 41.4 12 A5.4 5.4 0 1 0 30.6 12 Z"/>
    </g>
    <g data-part="arrow">
    <path class="gap" d="M33.7 25 A2.3 2.3 0 0 1 38.3 25 L38.3 35 A2.3 2.3 0 0 1 33.7 35 Z"/>
    <path d="M33.7 25 A2.3 2.3 0 0 1 38.3 25 L38.3 35 A2.3 2.3 0 0 1 33.7 35 Z"/>
    <path class="gap" d="M36.56 40.94 Q36 42 35.44 40.94 L31.16 32.86 Q30.6 31.8 31.8 31.8 L40.2 31.8 Q41.4 31.8 40.84 32.86 Z"/>
    <path d="M36.56 40.94 Q36 42 35.44 40.94 L31.16 32.86 Q30.6 31.8 31.8 31.8 L40.2 31.8 Q41.4 31.8 40.84 32.86 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s ac" d="M7.7 9 A2.3 2.3 0 0 1 12.3 9 L12.3 39 A2.3 2.3 0 0 1 7.7 39 Z"/>
    <path class="s ac" d="M4.6 39 A5.4 5.4 0 1 0 15.4 39 A5.4 5.4 0 1 0 4.6 39 Z"/>
    <path class="s ac" d="M4.6 9 A5.4 5.4 0 1 0 15.4 9 A5.4 5.4 0 1 0 4.6 9 Z"/>
    </g>
    <g data-part="branch">
    <path class="s" d="M10 26.3 Q10 27.3 11 27.3 L20.81 27.3 Q24.81 27.3 27.93 24.8 L34.66 19.42 Q35.44 18.8 34.81 18.02 L33.19 15.98 Q32.56 15.2 31.78 15.83 L26.32 20.2 Q23.19 22.7 19.19 22.7 L11 22.7 Q10 22.7 10 23.7 Z"/>
    <path class="s" d="M30.6 12 A5.4 5.4 0 1 0 41.4 12 A5.4 5.4 0 1 0 30.6 12 Z"/>
    </g>
    <g data-part="arrow">
    <path class="s ac" d="M33.7 25 A2.3 2.3 0 0 1 38.3 25 L38.3 35 A2.3 2.3 0 0 1 33.7 35 Z"/>
    <path class="s ac" d="M36.56 40.94 Q36 42 35.44 40.94 L31.16 32.86 Q30.6 31.8 31.8 31.8 L40.2 31.8 Q41.4 31.8 40.84 32.86 Z"/>
    </g>`,
  pen: { 0: "M10 8.2 L10 39.8", 3: "M10 25 L19 25 Q24 25 27.9 21.88 L34 17", 5: "M36 24.2 L36 35.8", 6: "M36 35.8 L36.13 39.84 M31.68 32.79 L36.13 39.84 L40.43 32.91" },
  parts: { base: null, branch: null, arrow: null },
  motion: [
    { verb: "slide", part: "branch", by: [0, -4], hold: 50, sfx: "swoosh" },
  ],
};
