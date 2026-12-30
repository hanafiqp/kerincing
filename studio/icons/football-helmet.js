// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "football-helmet", label: "Football helmet", group: "Sports", story: "Clash of helmets", color: "#FF5263", accent: "#7C8DB5",
  body: "plastic", size: 1.4,
  glass: { front: ["helmet"], back: ["mask"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mask">
    <path class="sh" d="M26 27.6 Q26 29.2 27.6 29.2 L36.8 29.2 Q39.8 29.2 39.8 32.2 L39.8 32.8 Q39.8 35.8 36.8 35.8 L28.6 35.8 Q27 35.8 27 37.4 L27 38.6 Q27 40.2 28.6 40.2 L41.2 40.2 Q44.2 40.2 44.2 37.2 L44.2 27.8 Q44.2 24.8 41.2 24.8 L27.6 24.8 Q26 24.8 26 26.4 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M26 27.6 Q26 29.2 27.6 29.2 L36.8 29.2 Q39.8 29.2 39.8 32.2 L39.8 32.8 Q39.8 35.8 36.8 35.8 L28.6 35.8 Q27 35.8 27 37.4 L27 38.6 Q27 40.2 28.6 40.2 L41.2 40.2 Q44.2 40.2 44.2 37.2 L44.2 27.8 Q44.2 24.8 41.2 24.8 L27.6 24.8 Q26 24.8 26 26.4 Z" fill="#7C8DB5"/>
    <path class="sh" d="M27 34.1 A1.7 1.7 0 0 1 27 30.7 L42 30.7 A1.7 1.7 0 0 1 42 34.1 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M27 34.1 A1.7 1.7 0 0 1 27 30.7 L42 30.7 A1.7 1.7 0 0 1 42 34.1 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="helmet">
    <path class="sh" d="M23 4 C35 4 42 12 42 21 V24.6 H27 V36 A3 3 0 0 1 24 39 H16 C8 36 4 29 4 22 C4 12 12 4 23 4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M23 4 C35 4 42 12 42 21 V24.6 H27 V36 A3 3 0 0 1 24 39 H16 C8 36 4 29 4 22 C4 12 12 4 23 4 Z" fill="#FF5263"/>
    <circle cx="19" cy="25" r="3.4" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mask">
    <path class="gap" d="M26 27.6 Q26 29.2 27.6 29.2 L36.8 29.2 Q39.8 29.2 39.8 32.2 L39.8 32.8 Q39.8 35.8 36.8 35.8 L28.6 35.8 Q27 35.8 27 37.4 L27 38.6 Q27 40.2 28.6 40.2 L41.2 40.2 Q44.2 40.2 44.2 37.2 L44.2 27.8 Q44.2 24.8 41.2 24.8 L27.6 24.8 Q26 24.8 26 26.4 Z"/>
    <path d="M26 27.6 Q26 29.2 27.6 29.2 L36.8 29.2 Q39.8 29.2 39.8 32.2 L39.8 32.8 Q39.8 35.8 36.8 35.8 L28.6 35.8 Q27 35.8 27 37.4 L27 38.6 Q27 40.2 28.6 40.2 L41.2 40.2 Q44.2 40.2 44.2 37.2 L44.2 27.8 Q44.2 24.8 41.2 24.8 L27.6 24.8 Q26 24.8 26 26.4 Z"/>
    <path class="gap" d="M27 34.1 A1.7 1.7 0 0 1 27 30.7 L42 30.7 A1.7 1.7 0 0 1 42 34.1 Z"/>
    <path d="M27 34.1 A1.7 1.7 0 0 1 27 30.7 L42 30.7 A1.7 1.7 0 0 1 42 34.1 Z"/>
    </g>
    <g data-part="helmet">
    <path class="gap" d="M23 4 C35 4 42 12 42 21 V24.6 H27 V36 A3 3 0 0 1 24 39 H16 C8 36 4 29 4 22 C4 12 12 4 23 4 Z"/>
    <path d="M23 4 C35 4 42 12 42 21 V24.6 H27 V36 A3 3 0 0 1 24 39 H16 C8 36 4 29 4 22 C4 12 12 4 23 4 Z"/>
    <circle class="ko" cx="19" cy="25" r="3.4"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mask">
    <path class="s ac" d="M26 27.6 Q26 29.2 27.6 29.2 L36.8 29.2 Q39.8 29.2 39.8 32.2 L39.8 32.8 Q39.8 35.8 36.8 35.8 L28.6 35.8 Q27 35.8 27 37.4 L27 38.6 Q27 40.2 28.6 40.2 L41.2 40.2 Q44.2 40.2 44.2 37.2 L44.2 27.8 Q44.2 24.8 41.2 24.8 L27.6 24.8 Q26 24.8 26 26.4 Z"/>
    <path class="s ac" d="M27 34.1 A1.7 1.7 0 0 1 27 30.7 L42 30.7 A1.7 1.7 0 0 1 42 34.1 Z"/>
    </g>
    <g data-part="helmet">
    <path class="s" d="M23 4 C35 4 42 12 42 21 V24.6 H27 V36 A3 3 0 0 1 24 39 H16 C8 36 4 29 4 22 C4 12 12 4 23 4 Z"/>
    <circle class="dot" cx="19" cy="25" r="2.89"/>
    </g>
    </g>`,
  pen: { 0: "M26 27 L38 27 Q42 27 42 31 L42 34 Q42 38 38 38 L27 38", 1: "M26.8 32.4 L42.2 32.4", 2: [14.6, 7.4] },
  parts: { all: null, mask: "all", helmet: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2.4, sfx: "crunch" },
  ],
};
