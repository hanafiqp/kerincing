// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "geyser", label: "Geyser", group: "Sights", story: "Hisses, then bursts", color: "#38A8F0", accent: "#B98A5E",
  body: "water", size: 4,
  glass: { front: ["rock"], back: ["spray"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="spray">
    <path class="sh" d="M20.6 33 C20 24 18 20 12 17 A5.4 5.4 0 0 1 15 7.4 A9.4 9.4 0 0 1 33 7.4 A5.4 5.4 0 0 1 36 17 C30 20 28 24 27.4 33 Z" fill="#2e82be" transform="translate(0 1.6)"/>
    <path d="M20.6 33 C20 24 18 20 12 17 A5.4 5.4 0 0 1 15 7.4 A9.4 9.4 0 0 1 33 7.4 A5.4 5.4 0 0 1 36 17 C30 20 28 24 27.4 33 Z" fill="#38A8F0"/>
    </g>
    <g data-part="rock">
    <path class="sh" d="M4 44 C6 36 14 32 18 32 H30 C34 32 42 36 44 44 Z" fill="#8d6b52" transform="translate(0 1.6)"/>
    <path d="M4 44 C6 36 14 32 18 32 H30 C34 32 42 36 44 44 Z" fill="#B98A5E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="spray">
    <path class="gap" d="M20.6 33 C20 24 18 20 12 17 A5.4 5.4 0 0 1 15 7.4 A9.4 9.4 0 0 1 33 7.4 A5.4 5.4 0 0 1 36 17 C30 20 28 24 27.4 33 Z"/>
    <path d="M20.6 33 C20 24 18 20 12 17 A5.4 5.4 0 0 1 15 7.4 A9.4 9.4 0 0 1 33 7.4 A5.4 5.4 0 0 1 36 17 C30 20 28 24 27.4 33 Z"/>
    </g>
    <g data-part="rock">
    <path class="gap" d="M4 44 C6 36 14 32 18 32 H30 C34 32 42 36 44 44 Z"/>
    <path d="M4 44 C6 36 14 32 18 32 H30 C34 32 42 36 44 44 Z"/>
    </g>`,
  line: `
    <g data-part="spray">
    <path class="s" d="M20.6 33 C20 24 18 20 12 17 A5.4 5.4 0 0 1 15 7.4 A9.4 9.4 0 0 1 33 7.4 A5.4 5.4 0 0 1 36 17 C30 20 28 24 27.4 33 Z"/>
    </g>
    <g data-part="rock">
    <path class="s ac" d="M4 44 C6 36 14 32 18 32 H30 C34 32 42 36 44 44 Z"/>
    </g>`,
  pen: { 0: [47.6, 6.8], 1: "M4.73 41.83 L12.32 39.65 Q18.06 38 24.04 38 Q30.02 38 35.75 39.69 L43.26 41.9" },
  parts: { spray: null, rock: null },
  motion: [
    { verb: "pop", part: "spray", scale: 1.14, sfx: "steam", origin: "50% 100%" },
    { verb: "press", part: "rock", depth: 1.4, sfx: "none" },
  ],
};
