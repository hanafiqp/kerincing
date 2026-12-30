// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "computer-tower", label: "Computer tower", group: "Gadgets", story: "Fans spin up", color: "#7C8DB5", accent: "#4A90FF",
  body: "metal", size: 3,
  glass: { front: ["tower"], back: ["screen"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tower">
    <path class="sh" d="M8.4 3.6 H19.6 A3.4 3.4 0 0 1 23 7 V41 A3.4 3.4 0 0 1 19.6 44.4 H8.4 A3.4 3.4 0 0 1 5 41 V7 A3.4 3.4 0 0 1 8.4 3.6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M8.4 3.6 H19.6 A3.4 3.4 0 0 1 23 7 V41 A3.4 3.4 0 0 1 19.6 44.4 H8.4 A3.4 3.4 0 0 1 5 41 V7 A3.4 3.4 0 0 1 8.4 3.6 Z" fill="#7C8DB5"/>
    <path d="M10 11 L18 11 M10 17 L18 17" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="14" cy="33" r="3" fill="#fff"/>
    </g>
    <g data-part="screen">
    <path class="sh" d="M29.4 12 H42 A3 3 0 0 1 45 15 V27 A3 3 0 0 1 42 30 H29.4 A3 3 0 0 1 26.4 27 V15 A3 3 0 0 1 29.4 12 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M29.4 12 H42 A3 3 0 0 1 45 15 V27 A3 3 0 0 1 42 30 H29.4 A3 3 0 0 1 26.4 27 V15 A3 3 0 0 1 29.4 12 Z" fill="#4A90FF"/>
    <path class="sh" d="M33.4 30 A2.2 2.2 0 0 1 37.8 30 L37.8 40 A2.2 2.2 0 0 1 33.4 40 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M33.4 30 A2.2 2.2 0 0 1 37.8 30 L37.8 40 A2.2 2.2 0 0 1 33.4 40 Z" fill="#4A90FF"/>
    <path class="sh" d="M30 43.2 A2.2 2.2 0 0 1 30 38.8 L41.4 38.8 A2.2 2.2 0 0 1 41.4 43.2 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M30 43.2 A2.2 2.2 0 0 1 30 38.8 L41.4 38.8 A2.2 2.2 0 0 1 41.4 43.2 Z" fill="#4A90FF"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tower">
    <path class="gap" d="M8.4 3.6 H19.6 A3.4 3.4 0 0 1 23 7 V41 A3.4 3.4 0 0 1 19.6 44.4 H8.4 A3.4 3.4 0 0 1 5 41 V7 A3.4 3.4 0 0 1 8.4 3.6 Z"/>
    <path d="M8.4 3.6 H19.6 A3.4 3.4 0 0 1 23 7 V41 A3.4 3.4 0 0 1 19.6 44.4 H8.4 A3.4 3.4 0 0 1 5 41 V7 A3.4 3.4 0 0 1 8.4 3.6 Z"/>
    <path class="ko" d="M10 11.12 Q10 12.62 11.5 12.62 L16.5 12.62 Q18 12.62 18 11.12 L18 10.88 Q18 9.38 16.5 9.38 L11.5 9.38 Q10 9.38 10 10.88 Z"/>
    <path class="ko" d="M10 17.12 Q10 18.62 11.5 18.62 L16.5 18.62 Q18 18.62 18 17.12 L18 16.88 Q18 15.38 16.5 15.38 L11.5 15.38 Q10 15.38 10 16.88 Z"/>
    <circle class="ko" cx="14" cy="33" r="3"/>
    </g>
    <g data-part="screen">
    <path class="gap" d="M29.4 12 H42 A3 3 0 0 1 45 15 V27 A3 3 0 0 1 42 30 H29.4 A3 3 0 0 1 26.4 27 V15 A3 3 0 0 1 29.4 12 Z"/>
    <path d="M29.4 12 H42 A3 3 0 0 1 45 15 V27 A3 3 0 0 1 42 30 H29.4 A3 3 0 0 1 26.4 27 V15 A3 3 0 0 1 29.4 12 Z"/>
    <path class="gap" d="M33.4 30 A2.2 2.2 0 0 1 37.8 30 L37.8 40 A2.2 2.2 0 0 1 33.4 40 Z"/>
    <path d="M33.4 30 A2.2 2.2 0 0 1 37.8 30 L37.8 40 A2.2 2.2 0 0 1 33.4 40 Z"/>
    <path class="gap" d="M30 43.2 A2.2 2.2 0 0 1 30 38.8 L41.4 38.8 A2.2 2.2 0 0 1 41.4 43.2 Z"/>
    <path d="M30 43.2 A2.2 2.2 0 0 1 30 38.8 L41.4 38.8 A2.2 2.2 0 0 1 41.4 43.2 Z"/>
    </g>`,
  line: `
    <g data-part="tower">
    <path class="s" d="M8.4 3.6 H19.6 A3.4 3.4 0 0 1 23 7 V41 A3.4 3.4 0 0 1 19.6 44.4 H8.4 A3.4 3.4 0 0 1 5 41 V7 A3.4 3.4 0 0 1 8.4 3.6 Z"/>
    <path d="M10 11 L18 11 M10 17 L18 17"/>
    <circle class="dot" cx="14" cy="33" r="2.55"/>
    </g>
    <g data-part="screen">
    <path class="s ac" d="M29.4 12 H42 A3 3 0 0 1 45 15 V27 A3 3 0 0 1 42 30 H29.4 A3 3 0 0 1 26.4 27 V15 A3 3 0 0 1 29.4 12 Z"/>
    <path class="s ac" d="M33.4 30 A2.2 2.2 0 0 1 37.8 30 L37.8 40 A2.2 2.2 0 0 1 33.4 40 Z"/>
    <path class="s ac" d="M30 43.2 A2.2 2.2 0 0 1 30 38.8 L41.4 38.8 A2.2 2.2 0 0 1 41.4 43.2 Z"/>
    </g>`,
  pen: { 0: [18.2, 7.4], 3: [18.8, 6.2], 4: "M35.6 29.3 L35.6 40.7", 5: "M29.3 41 L42.1 41" },
  parts: { tower: null, screen: null },
  motion: [
    { verb: "press", part: "tower", depth: 1.6, sfx: "motor" },
    { verb: "pop", part: "screen", scale: 1.05, sfx: "none", delay: 140 },
  ],
};
