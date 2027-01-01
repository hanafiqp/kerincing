// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "guardrail", label: "Guardrail", group: "AI & data", story: "Stays on the road", color: "#A3B1CC", accent: "#8B5CF6",
  body: "ui", size: 0.5,
  glass: { front: ["rail", "spark"], back: ["posts"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="posts">
    <path class="sh" d="M9 20 H12 A2 2 0 0 1 14 22 V42.6 A2 2 0 0 1 12 44.6 H9 A2 2 0 0 1 7 42.6 V22 A2 2 0 0 1 9 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M9 20 H12 A2 2 0 0 1 14 22 V42.6 A2 2 0 0 1 12 44.6 H9 A2 2 0 0 1 7 42.6 V22 A2 2 0 0 1 9 20 Z" fill="#7C8DB5"/>
    <path class="sh" d="M36 20 H39 A2 2 0 0 1 41 22 V42.6 A2 2 0 0 1 39 44.6 H36 A2 2 0 0 1 34 42.6 V22 A2 2 0 0 1 36 20 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M36 20 H39 A2 2 0 0 1 41 22 V42.6 A2 2 0 0 1 39 44.6 H36 A2 2 0 0 1 34 42.6 V22 A2 2 0 0 1 36 20 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="rail">
    <path class="sh" d="M6 24 H42 A3 3 0 0 1 45 27 V28 A3 3 0 0 1 42 31 H6 A3 3 0 0 1 3 28 V27 A3 3 0 0 1 6 24 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M6 24 H42 A3 3 0 0 1 45 27 V28 A3 3 0 0 1 42 31 H6 A3 3 0 0 1 3 28 V27 A3 3 0 0 1 6 24 Z" fill="#A3B1CC"/>
    <path class="sh" d="M6 33 H42 A3 3 0 0 1 45 36 V37 A3 3 0 0 1 42 40 H6 A3 3 0 0 1 3 37 V36 A3 3 0 0 1 6 33 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M6 33 H42 A3 3 0 0 1 45 36 V37 A3 3 0 0 1 42 40 H6 A3 3 0 0 1 3 37 V36 A3 3 0 0 1 6 33 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M24 1.5999999999999996 C25.504 8.18 26.82 9.496 33.4 11 C26.82 12.504 25.504 13.82 24 20.4 C22.496 13.82 21.18 12.504 14.6 11 C21.18 9.496 22.496 8.18 24 1.5999999999999996 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 1.5999999999999996 C25.504 8.18 26.82 9.496 33.4 11 C26.82 12.504 25.504 13.82 24 20.4 C22.496 13.82 21.18 12.504 14.6 11 C21.18 9.496 22.496 8.18 24 1.5999999999999996 Z" fill="#8B5CF6"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="posts">
    <path class="gap" d="M9 20 H12 A2 2 0 0 1 14 22 V42.6 A2 2 0 0 1 12 44.6 H9 A2 2 0 0 1 7 42.6 V22 A2 2 0 0 1 9 20 Z"/>
    <path d="M9 20 H12 A2 2 0 0 1 14 22 V42.6 A2 2 0 0 1 12 44.6 H9 A2 2 0 0 1 7 42.6 V22 A2 2 0 0 1 9 20 Z"/>
    <path class="gap" d="M36 20 H39 A2 2 0 0 1 41 22 V42.6 A2 2 0 0 1 39 44.6 H36 A2 2 0 0 1 34 42.6 V22 A2 2 0 0 1 36 20 Z"/>
    <path d="M36 20 H39 A2 2 0 0 1 41 22 V42.6 A2 2 0 0 1 39 44.6 H36 A2 2 0 0 1 34 42.6 V22 A2 2 0 0 1 36 20 Z"/>
    </g>
    <g data-part="rail">
    <path class="gap" d="M6 24 H42 A3 3 0 0 1 45 27 V28 A3 3 0 0 1 42 31 H6 A3 3 0 0 1 3 28 V27 A3 3 0 0 1 6 24 Z"/>
    <path d="M6 24 H42 A3 3 0 0 1 45 27 V28 A3 3 0 0 1 42 31 H6 A3 3 0 0 1 3 28 V27 A3 3 0 0 1 6 24 Z"/>
    <path class="gap" d="M6 33 H42 A3 3 0 0 1 45 36 V37 A3 3 0 0 1 42 40 H6 A3 3 0 0 1 3 37 V36 A3 3 0 0 1 6 33 Z"/>
    <path d="M6 33 H42 A3 3 0 0 1 45 36 V37 A3 3 0 0 1 42 40 H6 A3 3 0 0 1 3 37 V36 A3 3 0 0 1 6 33 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M24 1.5999999999999996 C25.504 8.18 26.82 9.496 33.4 11 C26.82 12.504 25.504 13.82 24 20.4 C22.496 13.82 21.18 12.504 14.6 11 C21.18 9.496 22.496 8.18 24 1.5999999999999996 Z"/>
    <path d="M24 1.5999999999999996 C25.504 8.18 26.82 9.496 33.4 11 C26.82 12.504 25.504 13.82 24 20.4 C22.496 13.82 21.18 12.504 14.6 11 C21.18 9.496 22.496 8.18 24 1.5999999999999996 Z"/>
    </g>`,
  line: `
    <g data-part="posts">
    <path class="s ac" d="M9 20 H12 A2 2 0 0 1 14 22 V42.6 A2 2 0 0 1 12 44.6 H9 A2 2 0 0 1 7 42.6 V22 A2 2 0 0 1 9 20 Z"/>
    <path class="s ac" d="M36 20 H39 A2 2 0 0 1 41 22 V42.6 A2 2 0 0 1 39 44.6 H36 A2 2 0 0 1 34 42.6 V22 A2 2 0 0 1 36 20 Z"/>
    </g>
    <g data-part="rail">
    <path class="s" d="M6 24 H42 A3 3 0 0 1 45 27 V28 A3 3 0 0 1 42 31 H6 A3 3 0 0 1 3 28 V27 A3 3 0 0 1 6 24 Z"/>
    <path class="s" d="M6 33 H42 A3 3 0 0 1 45 36 V37 A3 3 0 0 1 42 40 H6 A3 3 0 0 1 3 37 V36 A3 3 0 0 1 6 33 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M24 1.5999999999999996 C25.504 8.18 26.82 9.496 33.4 11 C26.82 12.504 25.504 13.82 24 20.4 C22.496 13.82 21.18 12.504 14.6 11 C21.18 9.496 22.496 8.18 24 1.5999999999999996 Z"/>
    </g>`,
  pen: { 0: "M10.5 21.3 L10.5 43.3", 1: "M37.5 21.3 L37.5 43.3", 2: "M43.7 27.5 L4.3 27.5", 3: "M43.7 36.5 L4.3 36.5", 4: [5, 6.2] },
  parts: { posts: null, rail: null, spark: null },
  motion: [
    { verb: "slide", part: "spark", by: [0, 3], hold: 50, sfx: "halt" },
  ],
};
