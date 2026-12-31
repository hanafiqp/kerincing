// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "caramel-pudding", label: "Caramel pudding", group: "Snacks & sweets", story: "Wobble, wobble", color: "#FFBE2E", accent: "#A9683A",
  body: "food", size: 0.4,
  glass: { front: ["pudding"], back: ["plate"], top: ["caramel"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="plate">
    <path class="sh" d="M6 38 H42 A3 3 0 0 1 45 41 V41.4 A3 3 0 0 1 42 44.4 H6 A3 3 0 0 1 3 41.4 V41 A3 3 0 0 1 6 38 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M6 38 H42 A3 3 0 0 1 45 41 V41.4 A3 3 0 0 1 42 44.4 H6 A3 3 0 0 1 3 41.4 V41 A3 3 0 0 1 6 38 Z" fill="#4A90FF"/>
    </g>
    <g data-part="pudding">
    <path class="sh" d="M14 12 H34 L40 39 H8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M14 12 H34 L40 39 H8 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="caramel">
    <path class="sh" d="M15 8 H33 L36 19 C34 24 30 22 29 19 C27 24 21 24 19 19 C18 22 14 24 12 19 Z" fill="#815237" transform="translate(0 1.6)"/>
    <path d="M15 8 H33 L36 19 C34 24 30 22 29 19 C27 24 21 24 19 19 C18 22 14 24 12 19 Z" fill="#A9683A"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="plate">
    <path class="gap" d="M6 38 H42 A3 3 0 0 1 45 41 V41.4 A3 3 0 0 1 42 44.4 H6 A3 3 0 0 1 3 41.4 V41 A3 3 0 0 1 6 38 Z"/>
    <path d="M6 38 H42 A3 3 0 0 1 45 41 V41.4 A3 3 0 0 1 42 44.4 H6 A3 3 0 0 1 3 41.4 V41 A3 3 0 0 1 6 38 Z"/>
    </g>
    <g data-part="pudding">
    <path class="gap" d="M14 12 H34 L40 39 H8 Z"/>
    <path d="M14 12 H34 L40 39 H8 Z"/>
    </g>
    <g data-part="caramel">
    <path class="gap" d="M15 8 H33 L36 19 C34 24 30 22 29 19 C27 24 21 24 19 19 C18 22 14 24 12 19 Z"/>
    <path d="M15 8 H33 L36 19 C34 24 30 22 29 19 C27 24 21 24 19 19 C18 22 14 24 12 19 Z"/>
    </g>`,
  line: `
    <g data-part="plate">
    <path class="s ac" d="M6 38 H42 A3 3 0 0 1 45 41 V41.4 A3 3 0 0 1 42 44.4 H6 A3 3 0 0 1 3 41.4 V41 A3 3 0 0 1 6 38 Z"/>
    </g>
    <g data-part="pudding">
    <path class="s" d="M14 12 H34 L40 39 H8 Z"/>
    </g>
    <g data-part="caramel">
    <path class="s ac" d="M15 8 H33 L36 19 C34 24 30 22 29 19 C27 24 21 24 19 19 C18 22 14 24 12 19 Z"/>
    </g>`,
  pen: { 0: "M43.7 41.2 L4.3 41.2", 1: [35.6, 7.4], 2: [9.8, 6.2] },
  parts: { plate: null, pudding: null, caramel: null },
  motion: [
    { verb: "ring", part: "pudding", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "boing" },
    { verb: "ring", part: "caramel", pivot: [24, 40], style: "rattle", amp: 5, cycles: 3, tone: "none", sfx: "none" },
  ],
};
