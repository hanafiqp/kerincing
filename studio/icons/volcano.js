// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "volcano", label: "Volcano", group: "Weather", story: "Rumbles and erupts", color: "#8A5A44", accent: "#FF6B2C",
  body: "stone", size: 4,
  glass: { front: ["cone"], back: ["lava"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lava">
    <path class="sh" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 12 A2.3 2.3 0 0 1 21.7 12 Z" fill="#c1542d" transform="translate(0 1.6)"/>
    <path d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 12 A2.3 2.3 0 0 1 21.7 12 Z" fill="#FF6B2C"/>
    <path class="sh" d="M12.63 7.98 A2.2 2.2 0 0 1 16.57 6.02 L19.37 11.62 A2.2 2.2 0 0 1 15.43 13.58 Z" fill="#c1542d" transform="translate(0 1.6)"/>
    <path d="M12.63 7.98 A2.2 2.2 0 0 1 16.57 6.02 L19.37 11.62 A2.2 2.2 0 0 1 15.43 13.58 Z" fill="#FF6B2C"/>
    <path class="sh" d="M31.43 6.02 A2.2 2.2 0 0 1 35.37 7.98 L32.57 13.58 A2.2 2.2 0 0 1 28.63 11.62 Z" fill="#c1542d" transform="translate(0 1.6)"/>
    <path d="M31.43 6.02 A2.2 2.2 0 0 1 35.37 7.98 L32.57 13.58 A2.2 2.2 0 0 1 28.63 11.62 Z" fill="#FF6B2C"/>
    </g>
    <g data-part="cone">
    <path class="sh" d="M15.75 20.05 Q17 18 19.4 18 L28.6 18 Q31 18 32.25 20.05 L43.35 38.28 Q44.4 40 44.2 42 L44.2 42.01 Q44 44 42 44 L6 44 Q4 44 3.8 42.01 L3.8 42 Q3.6 40 4.65 38.28 Z" fill="#6a483f" transform="translate(0 1.6)"/>
    <path d="M15.75 20.05 Q17 18 19.4 18 L28.6 18 Q31 18 32.25 20.05 L43.35 38.28 Q44.4 40 44.2 42 L44.2 42.01 Q44 44 42 44 L6 44 Q4 44 3.8 42.01 L3.8 42 Q3.6 40 4.65 38.28 Z" fill="#8A5A44"/>
    <path d="M17.4 18 H30.6 L33 22.4 C31 25.6 29 24 27.4 26.4 C26 29 23.4 29 22 25.4 C20.6 23 18 25.4 15 22.4 Z" fill="#e5dbd6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lava">
    <path class="gap" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 12 A2.3 2.3 0 0 1 21.7 12 Z"/>
    <path d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 12 A2.3 2.3 0 0 1 21.7 12 Z"/>
    <path class="gap" d="M12.63 7.98 A2.2 2.2 0 0 1 16.57 6.02 L19.37 11.62 A2.2 2.2 0 0 1 15.43 13.58 Z"/>
    <path d="M12.63 7.98 A2.2 2.2 0 0 1 16.57 6.02 L19.37 11.62 A2.2 2.2 0 0 1 15.43 13.58 Z"/>
    <path class="gap" d="M31.43 6.02 A2.2 2.2 0 0 1 35.37 7.98 L32.57 13.58 A2.2 2.2 0 0 1 28.63 11.62 Z"/>
    <path d="M31.43 6.02 A2.2 2.2 0 0 1 35.37 7.98 L32.57 13.58 A2.2 2.2 0 0 1 28.63 11.62 Z"/>
    </g>
    <g data-part="cone">
    <path class="gap" d="M15.75 20.05 Q17 18 19.4 18 L28.6 18 Q31 18 32.25 20.05 L43.35 38.28 Q44.4 40 44.2 42 L44.2 42.01 Q44 44 42 44 L6 44 Q4 44 3.8 42.01 L3.8 42 Q3.6 40 4.65 38.28 Z"/>
    <path d="M15.75 20.05 Q17 18 19.4 18 L28.6 18 Q31 18 32.25 20.05 L43.35 38.28 Q44.4 40 44.2 42 L44.2 42.01 Q44 44 42 44 L6 44 Q4 44 3.8 42.01 L3.8 42 Q3.6 40 4.65 38.28 Z"/>
    <path class="ko" d="M17.4 18 H30.6 L33 22.4 C31 25.6 29 24 27.4 26.4 C26 29 23.4 29 22 25.4 C20.6 23 18 25.4 15 22.4 Z"/>
    </g>`,
  line: `
    <g data-part="lava">
    <path class="s ac" d="M21.7 4 A2.3 2.3 0 0 1 26.3 4 L26.3 12 A2.3 2.3 0 0 1 21.7 12 Z"/>
    <path class="s ac" d="M12.63 7.98 A2.2 2.2 0 0 1 16.57 6.02 L19.37 11.62 A2.2 2.2 0 0 1 15.43 13.58 Z"/>
    <path class="s ac" d="M31.43 6.02 A2.2 2.2 0 0 1 35.37 7.98 L32.57 13.58 A2.2 2.2 0 0 1 28.63 11.62 Z"/>
    </g>
    <g data-part="cone">
    <path class="s" d="M15.75 20.05 Q17 18 19.4 18 L28.6 18 Q31 18 32.25 20.05 L43.35 38.28 Q44.4 40 44.2 42 L44.2 42.01 Q44 44 42 44 L6 44 Q4 44 3.8 42.01 L3.8 42 Q3.6 40 4.65 38.28 Z"/>
    <path class="s lt" d="M17.4 18 H30.6 L33 22.4 C31 25.6 29 24 27.4 26.4 C26 29 23.4 29 22 25.4 C20.6 23 18 25.4 15 22.4 Z"/>
    </g>`,
  pen: { 0: "M24 3.2 L24 12.8", 1: "M14.29 6.37 L17.71 13.23", 2: "M33.71 6.37 L30.29 13.23", 3: [27.8, 7.4] },
  parts: { lava: null, cone: null },
  motion: [
    { verb: "ring", part: "cone", pivot: [24, 44], style: "rattle", amp: 2, cycles: 3, tone: "none", sfx: "thunder" },
    { verb: "slide", part: "lava", by: [0, -4], hold: 50, sfx: "fire", delay: 160 },
  ],
};
