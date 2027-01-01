// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ssd", label: "SSD", group: "Gear & gadgets", story: "No moving parts", color: "#16B8C4", accent: "#FFBE2E",
  body: "metal", size: 0.2,
  glass: { front: ["drive"], back: ["pins"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="pins">
    <path class="sh" d="M13.6 37 H34.4 A1.6 1.6 0 0 1 36 38.6 V42.8 A1.6 1.6 0 0 1 34.4 44.4 H13.6 A1.6 1.6 0 0 1 12 42.8 V38.6 A1.6 1.6 0 0 1 13.6 37 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M13.6 37 H34.4 A1.6 1.6 0 0 1 36 38.6 V42.8 A1.6 1.6 0 0 1 34.4 44.4 H13.6 A1.6 1.6 0 0 1 12 42.8 V38.6 A1.6 1.6 0 0 1 13.6 37 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="drive">
    <path class="sh" d="M12 4 H36 A5 5 0 0 1 41 9 V33 A5 5 0 0 1 36 38 H12 A5 5 0 0 1 7 33 V9 A5 5 0 0 1 12 4 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M12 4 H36 A5 5 0 0 1 41 9 V33 A5 5 0 0 1 36 38 H12 A5 5 0 0 1 7 33 V9 A5 5 0 0 1 12 4 Z" fill="#16B8C4"/>
    <path d="M15 10 H33 A2 2 0 0 1 35 12 V20 A2 2 0 0 1 33 22 H15 A2 2 0 0 1 13 20 V12 A2 2 0 0 1 15 10 Z" fill="#cceff2"/>
    <path d="M20 31 L33 31" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="31" r="2" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="pins">
    <path class="gap" d="M13.6 37 H34.4 A1.6 1.6 0 0 1 36 38.6 V42.8 A1.6 1.6 0 0 1 34.4 44.4 H13.6 A1.6 1.6 0 0 1 12 42.8 V38.6 A1.6 1.6 0 0 1 13.6 37 Z"/>
    <path d="M13.6 37 H34.4 A1.6 1.6 0 0 1 36 38.6 V42.8 A1.6 1.6 0 0 1 34.4 44.4 H13.6 A1.6 1.6 0 0 1 12 42.8 V38.6 A1.6 1.6 0 0 1 13.6 37 Z"/>
    </g>
    <g data-part="drive">
    <path class="gap" d="M12 4 H36 A5 5 0 0 1 41 9 V33 A5 5 0 0 1 36 38 H12 A5 5 0 0 1 7 33 V9 A5 5 0 0 1 12 4 Z"/>
    <path d="M12 4 H36 A5 5 0 0 1 41 9 V33 A5 5 0 0 1 36 38 H12 A5 5 0 0 1 7 33 V9 A5 5 0 0 1 12 4 Z"/>
    <path class="ko" d="M15 10 H33 A2 2 0 0 1 35 12 V20 A2 2 0 0 1 33 22 H15 A2 2 0 0 1 13 20 V12 A2 2 0 0 1 15 10 Z"/>
    <path class="ko" d="M20 31.12 Q20 32.62 21.5 32.62 L31.5 32.62 Q33 32.62 33 31.12 L33 30.88 Q33 29.38 31.5 29.38 L21.5 29.38 Q20 29.38 20 30.88 Z"/>
    <circle class="ko" cx="14" cy="31" r="2"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="pins">
    <path class="s ac" d="M13.6 37 H34.4 A1.6 1.6 0 0 1 36 38.6 V42.8 A1.6 1.6 0 0 1 34.4 44.4 H13.6 A1.6 1.6 0 0 1 12 42.8 V38.6 A1.6 1.6 0 0 1 13.6 37 Z"/>
    </g>
    <g data-part="drive">
    <path class="s" d="M12 4 H36 A5 5 0 0 1 41 9 V33 A5 5 0 0 1 36 38 H12 A5 5 0 0 1 7 33 V9 A5 5 0 0 1 12 4 Z"/>
    <path class="s lt" d="M15 10 H33 A2 2 0 0 1 35 12 V20 A2 2 0 0 1 33 22 H15 A2 2 0 0 1 13 20 V12 A2 2 0 0 1 15 10 Z"/>
    <path d="M20 31 L33 31"/>
    <circle class="dot" cx="14" cy="31" r="1.7"/>
    </g>
    </g>`,
  pen: { 0: "M13.3 40.7 L34.7 40.7", 1: [33.2, 7.4] },
  parts: { all: null, pins: "all", drive: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "zap" },
  ],
};
