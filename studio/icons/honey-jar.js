// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "honey-jar", label: "Honey jar", group: "Food", story: "Honey drips", color: "#F2A71E", accent: "#8A5636",
  body: "glass", size: 0.6,
  glass: { front: ["jar"], back: ["lid"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lid">
    <path class="sh" d="M12 4 H36 A3 3 0 0 1 39 7 V9.4 A3 3 0 0 1 36 12.4 H12 A3 3 0 0 1 9 9.4 V7 A3 3 0 0 1 12 4 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M12 4 H36 A3 3 0 0 1 39 7 V9.4 A3 3 0 0 1 36 12.4 H12 A3 3 0 0 1 9 9.4 V7 A3 3 0 0 1 12 4 Z" fill="#8A5636"/>
    </g>
    <g data-part="jar">
    <path class="sh" d="M12 14 H36 C40 17 42 20 42 25 V38 A6 6 0 0 1 36 44 H12 A6 6 0 0 1 6 38 V25 C6 20 8 17 12 14 Z" fill="#b78123" transform="translate(0 1.6)"/>
    <path d="M12 14 H36 C40 17 42 20 42 25 V38 A6 6 0 0 1 36 44 H12 A6 6 0 0 1 6 38 V25 C6 20 8 17 12 14 Z" fill="#F2A71E"/>
    <path d="M22.78 21.69 Q24 21 25.22 21.69 L30.18 24.51 Q31.4 25.2 31.4 26.6 L31.4 32.4 Q31.4 33.8 30.18 34.49 L25.22 37.31 Q24 38 22.78 37.31 L17.82 34.49 Q16.6 33.8 16.6 32.4 L16.6 26.6 Q16.6 25.2 17.82 24.51 Z" fill="#fcecce"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lid">
    <path class="gap" d="M12 4 H36 A3 3 0 0 1 39 7 V9.4 A3 3 0 0 1 36 12.4 H12 A3 3 0 0 1 9 9.4 V7 A3 3 0 0 1 12 4 Z"/>
    <path d="M12 4 H36 A3 3 0 0 1 39 7 V9.4 A3 3 0 0 1 36 12.4 H12 A3 3 0 0 1 9 9.4 V7 A3 3 0 0 1 12 4 Z"/>
    </g>
    <g data-part="jar">
    <path class="gap" d="M12 14 H36 C40 17 42 20 42 25 V38 A6 6 0 0 1 36 44 H12 A6 6 0 0 1 6 38 V25 C6 20 8 17 12 14 Z"/>
    <path d="M12 14 H36 C40 17 42 20 42 25 V38 A6 6 0 0 1 36 44 H12 A6 6 0 0 1 6 38 V25 C6 20 8 17 12 14 Z"/>
    <path class="ko" d="M22.78 21.69 Q24 21 25.22 21.69 L30.18 24.51 Q31.4 25.2 31.4 26.6 L31.4 32.4 Q31.4 33.8 30.18 34.49 L25.22 37.31 Q24 38 22.78 37.31 L17.82 34.49 Q16.6 33.8 16.6 32.4 L16.6 26.6 Q16.6 25.2 17.82 24.51 Z"/>
    </g>`,
  line: `
    <g data-part="lid">
    <path class="s ac" d="M12 4 H36 A3 3 0 0 1 39 7 V9.4 A3 3 0 0 1 36 12.4 H12 A3 3 0 0 1 9 9.4 V7 A3 3 0 0 1 12 4 Z"/>
    </g>
    <g data-part="jar">
    <path class="s" d="M12 14 H36 C40 17 42 20 42 25 V38 A6 6 0 0 1 36 44 H12 A6 6 0 0 1 6 38 V25 C6 20 8 17 12 14 Z"/>
    <path class="s lt" d="M22.78 21.69 Q24 21 25.22 21.69 L30.18 24.51 Q31.4 25.2 31.4 26.6 L31.4 32.4 Q31.4 33.8 30.18 34.49 L25.22 37.31 Q24 38 22.78 37.31 L17.82 34.49 Q16.6 33.8 16.6 32.4 L16.6 26.6 Q16.6 25.2 17.82 24.51 Z"/>
    </g>`,
  pen: { 1: [30.8, 7.4] },
  parts: { lid: null, jar: null },
  motion: [
    { verb: "open", hinge: [10, 8], angle: -12, hold: 120, material: "soft", sfx: "squish", part: "lid" },
    { verb: "press", part: "jar", depth: 1.2, sfx: "none" },
  ],
};
