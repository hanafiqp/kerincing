// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "kanban", label: "Kanban", group: "Plans & scans", story: "Moves to done", color: "#16B8C4", accent: "#FFBE2E",
  body: "ui", size: 0.8,
  glass: { front: ["cols"], back: [], top: ["cards", "done"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cols">
    <path class="sh" d="M6 4 H12.6 A3 3 0 0 1 15.6 7 V41 A3 3 0 0 1 12.6 44 H6 A3 3 0 0 1 3 41 V7 A3 3 0 0 1 6 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M6 4 H12.6 A3 3 0 0 1 15.6 7 V41 A3 3 0 0 1 12.6 44 H6 A3 3 0 0 1 3 41 V7 A3 3 0 0 1 6 4 Z" fill="#16B8C4"/>
    <path class="sh" d="M20.7 4 H27.3 A3 3 0 0 1 30.3 7 V41 A3 3 0 0 1 27.3 44 H20.7 A3 3 0 0 1 17.7 41 V7 A3 3 0 0 1 20.7 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M20.7 4 H27.3 A3 3 0 0 1 30.3 7 V41 A3 3 0 0 1 27.3 44 H20.7 A3 3 0 0 1 17.7 41 V7 A3 3 0 0 1 20.7 4 Z" fill="#16B8C4"/>
    <path class="sh" d="M35.4 4 H42 A3 3 0 0 1 45 7 V41 A3 3 0 0 1 42 44 H35.4 A3 3 0 0 1 32.4 41 V7 A3 3 0 0 1 35.4 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M35.4 4 H42 A3 3 0 0 1 45 7 V41 A3 3 0 0 1 42 44 H35.4 A3 3 0 0 1 32.4 41 V7 A3 3 0 0 1 35.4 4 Z" fill="#16B8C4"/>
    </g>
    <g data-part="cards">
    <path class="sh" d="M7 8 H11.6 A1.4 1.4 0 0 1 13 9.4 V15.6 A1.4 1.4 0 0 1 11.6 17 H7 A1.4 1.4 0 0 1 5.6 15.6 V9.4 A1.4 1.4 0 0 1 7 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7 8 H11.6 A1.4 1.4 0 0 1 13 9.4 V15.6 A1.4 1.4 0 0 1 11.6 17 H7 A1.4 1.4 0 0 1 5.6 15.6 V9.4 A1.4 1.4 0 0 1 7 8 Z" fill="#FFBE2E"/>
    <path class="sh" d="M7 19.6 H11.6 A1.4 1.4 0 0 1 13 21 V27.2 A1.4 1.4 0 0 1 11.6 28.6 H7 A1.4 1.4 0 0 1 5.6 27.2 V21 A1.4 1.4 0 0 1 7 19.6 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M7 19.6 H11.6 A1.4 1.4 0 0 1 13 21 V27.2 A1.4 1.4 0 0 1 11.6 28.6 H7 A1.4 1.4 0 0 1 5.6 27.2 V21 A1.4 1.4 0 0 1 7 19.6 Z" fill="#FFBE2E"/>
    <path class="sh" d="M21.7 8 H26.3 A1.4 1.4 0 0 1 27.7 9.4 V15.6 A1.4 1.4 0 0 1 26.3 17 H21.7 A1.4 1.4 0 0 1 20.3 15.6 V9.4 A1.4 1.4 0 0 1 21.7 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M21.7 8 H26.3 A1.4 1.4 0 0 1 27.7 9.4 V15.6 A1.4 1.4 0 0 1 26.3 17 H21.7 A1.4 1.4 0 0 1 20.3 15.6 V9.4 A1.4 1.4 0 0 1 21.7 8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="done">
    <path class="sh" d="M36.4 8 H41 A1.4 1.4 0 0 1 42.4 9.4 V15.6 A1.4 1.4 0 0 1 41 17 H36.4 A1.4 1.4 0 0 1 35 15.6 V9.4 A1.4 1.4 0 0 1 36.4 8 Z" fill="#c16b3a" transform="translate(0 1.6)"/>
    <path d="M36.4 8 H41 A1.4 1.4 0 0 1 42.4 9.4 V15.6 A1.4 1.4 0 0 1 41 17 H36.4 A1.4 1.4 0 0 1 35 15.6 V9.4 A1.4 1.4 0 0 1 36.4 8 Z" fill="#FF8A3D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cols">
    <path class="gap" d="M6 4 H12.6 A3 3 0 0 1 15.6 7 V41 A3 3 0 0 1 12.6 44 H6 A3 3 0 0 1 3 41 V7 A3 3 0 0 1 6 4 Z"/>
    <path d="M6 4 H12.6 A3 3 0 0 1 15.6 7 V41 A3 3 0 0 1 12.6 44 H6 A3 3 0 0 1 3 41 V7 A3 3 0 0 1 6 4 Z"/>
    <path class="gap" d="M20.7 4 H27.3 A3 3 0 0 1 30.3 7 V41 A3 3 0 0 1 27.3 44 H20.7 A3 3 0 0 1 17.7 41 V7 A3 3 0 0 1 20.7 4 Z"/>
    <path d="M20.7 4 H27.3 A3 3 0 0 1 30.3 7 V41 A3 3 0 0 1 27.3 44 H20.7 A3 3 0 0 1 17.7 41 V7 A3 3 0 0 1 20.7 4 Z"/>
    <path class="gap" d="M35.4 4 H42 A3 3 0 0 1 45 7 V41 A3 3 0 0 1 42 44 H35.4 A3 3 0 0 1 32.4 41 V7 A3 3 0 0 1 35.4 4 Z"/>
    <path d="M35.4 4 H42 A3 3 0 0 1 45 7 V41 A3 3 0 0 1 42 44 H35.4 A3 3 0 0 1 32.4 41 V7 A3 3 0 0 1 35.4 4 Z"/>
    </g>
    <g data-part="cards">
    <path class="gap" d="M7 8 H11.6 A1.4 1.4 0 0 1 13 9.4 V15.6 A1.4 1.4 0 0 1 11.6 17 H7 A1.4 1.4 0 0 1 5.6 15.6 V9.4 A1.4 1.4 0 0 1 7 8 Z"/>
    <path d="M7 8 H11.6 A1.4 1.4 0 0 1 13 9.4 V15.6 A1.4 1.4 0 0 1 11.6 17 H7 A1.4 1.4 0 0 1 5.6 15.6 V9.4 A1.4 1.4 0 0 1 7 8 Z"/>
    <path class="gap" d="M7 19.6 H11.6 A1.4 1.4 0 0 1 13 21 V27.2 A1.4 1.4 0 0 1 11.6 28.6 H7 A1.4 1.4 0 0 1 5.6 27.2 V21 A1.4 1.4 0 0 1 7 19.6 Z"/>
    <path d="M7 19.6 H11.6 A1.4 1.4 0 0 1 13 21 V27.2 A1.4 1.4 0 0 1 11.6 28.6 H7 A1.4 1.4 0 0 1 5.6 27.2 V21 A1.4 1.4 0 0 1 7 19.6 Z"/>
    <path class="gap" d="M21.7 8 H26.3 A1.4 1.4 0 0 1 27.7 9.4 V15.6 A1.4 1.4 0 0 1 26.3 17 H21.7 A1.4 1.4 0 0 1 20.3 15.6 V9.4 A1.4 1.4 0 0 1 21.7 8 Z"/>
    <path d="M21.7 8 H26.3 A1.4 1.4 0 0 1 27.7 9.4 V15.6 A1.4 1.4 0 0 1 26.3 17 H21.7 A1.4 1.4 0 0 1 20.3 15.6 V9.4 A1.4 1.4 0 0 1 21.7 8 Z"/>
    </g>
    <g data-part="done">
    <path class="gap" d="M36.4 8 H41 A1.4 1.4 0 0 1 42.4 9.4 V15.6 A1.4 1.4 0 0 1 41 17 H36.4 A1.4 1.4 0 0 1 35 15.6 V9.4 A1.4 1.4 0 0 1 36.4 8 Z"/>
    <path d="M36.4 8 H41 A1.4 1.4 0 0 1 42.4 9.4 V15.6 A1.4 1.4 0 0 1 41 17 H36.4 A1.4 1.4 0 0 1 35 15.6 V9.4 A1.4 1.4 0 0 1 36.4 8 Z"/>
    </g>`,
  line: `
    <g data-part="cols">
    <path class="s" d="M6 4 H12.6 A3 3 0 0 1 15.6 7 V41 A3 3 0 0 1 12.6 44 H6 A3 3 0 0 1 3 41 V7 A3 3 0 0 1 6 4 Z"/>
    <path class="s" d="M20.7 4 H27.3 A3 3 0 0 1 30.3 7 V41 A3 3 0 0 1 27.3 44 H20.7 A3 3 0 0 1 17.7 41 V7 A3 3 0 0 1 20.7 4 Z"/>
    <path class="s" d="M35.4 4 H42 A3 3 0 0 1 45 7 V41 A3 3 0 0 1 42 44 H35.4 A3 3 0 0 1 32.4 41 V7 A3 3 0 0 1 35.4 4 Z"/>
    </g>
    <g data-part="cards">
    <path class="s ac" d="M7 8 H11.6 A1.4 1.4 0 0 1 13 9.4 V15.6 A1.4 1.4 0 0 1 11.6 17 H7 A1.4 1.4 0 0 1 5.6 15.6 V9.4 A1.4 1.4 0 0 1 7 8 Z"/>
    <path class="s ac" d="M7 19.6 H11.6 A1.4 1.4 0 0 1 13 21 V27.2 A1.4 1.4 0 0 1 11.6 28.6 H7 A1.4 1.4 0 0 1 5.6 27.2 V21 A1.4 1.4 0 0 1 7 19.6 Z"/>
    <path class="s ac" d="M21.7 8 H26.3 A1.4 1.4 0 0 1 27.7 9.4 V15.6 A1.4 1.4 0 0 1 26.3 17 H21.7 A1.4 1.4 0 0 1 20.3 15.6 V9.4 A1.4 1.4 0 0 1 21.7 8 Z"/>
    </g>
    <g data-part="done">
    <path class="s ac" d="M36.4 8 H41 A1.4 1.4 0 0 1 42.4 9.4 V15.6 A1.4 1.4 0 0 1 41 17 H36.4 A1.4 1.4 0 0 1 35 15.6 V9.4 A1.4 1.4 0 0 1 36.4 8 Z"/>
    </g>`,
  pen: { 1: [0.2, 7], 2: [27.8, 7] },
  parts: { cols: null, cards: null, done: null },
  motion: [
    { verb: "slide", part: "cards", by: [0, 6], hold: 50, sfx: "card" },
  ],
};
