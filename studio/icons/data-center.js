// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "data-center", label: "Data center", group: "Infrastructure", story: "Hums all night", color: "#7C8DB5",
  body: "stone", size: 9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="tower">
    <path class="sh" d="M6 16 H19.2 A2.4 2.4 0 0 1 21.6 18.4 V41.6 A2.4 2.4 0 0 1 19.2 44 H6 A2.4 2.4 0 0 1 3.6 41.6 V18.4 A2.4 2.4 0 0 1 6 16 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M6 16 H19.2 A2.4 2.4 0 0 1 21.6 18.4 V41.6 A2.4 2.4 0 0 1 19.2 44 H6 A2.4 2.4 0 0 1 3.6 41.6 V18.4 A2.4 2.4 0 0 1 6 16 Z" fill="#7C8DB5"/>
    <path class="sh" d="M28.8 6 H42 A2.4 2.4 0 0 1 44.4 8.4 V41.6 A2.4 2.4 0 0 1 42 44 H28.8 A2.4 2.4 0 0 1 26.4 41.6 V8.4 A2.4 2.4 0 0 1 28.8 6 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M28.8 6 H42 A2.4 2.4 0 0 1 44.4 8.4 V41.6 A2.4 2.4 0 0 1 42 44 H28.8 A2.4 2.4 0 0 1 26.4 41.6 V8.4 A2.4 2.4 0 0 1 28.8 6 Z" fill="#7C8DB5"/>
    <path d="M13.4 23 L16.4 23 M13.4 30 L16.4 30 M13.4 37 L16.4 37 M36.4 14 L39.4 14 M36.4 22 L39.4 22 M36.4 30 L39.4 30 M36.4 38 L39.4 38" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="9" cy="23" r="1.8" fill="#fff"/>
    <circle cx="9" cy="30" r="1.8" fill="#fff"/>
    <circle cx="9" cy="37" r="1.8" fill="#fff"/>
    <circle cx="32" cy="14" r="1.8" fill="#fff"/>
    <circle cx="32" cy="22" r="1.8" fill="#fff"/>
    <circle cx="32" cy="30" r="1.8" fill="#fff"/>
    <circle cx="32" cy="38" r="1.8" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="tower">
    <path class="gap" d="M6 16 H19.2 A2.4 2.4 0 0 1 21.6 18.4 V41.6 A2.4 2.4 0 0 1 19.2 44 H6 A2.4 2.4 0 0 1 3.6 41.6 V18.4 A2.4 2.4 0 0 1 6 16 Z"/>
    <path d="M6 16 H19.2 A2.4 2.4 0 0 1 21.6 18.4 V41.6 A2.4 2.4 0 0 1 19.2 44 H6 A2.4 2.4 0 0 1 3.6 41.6 V18.4 A2.4 2.4 0 0 1 6 16 Z"/>
    <path class="gap" d="M28.8 6 H42 A2.4 2.4 0 0 1 44.4 8.4 V41.6 A2.4 2.4 0 0 1 42 44 H28.8 A2.4 2.4 0 0 1 26.4 41.6 V8.4 A2.4 2.4 0 0 1 28.8 6 Z"/>
    <path d="M28.8 6 H42 A2.4 2.4 0 0 1 44.4 8.4 V41.6 A2.4 2.4 0 0 1 42 44 H28.8 A2.4 2.4 0 0 1 26.4 41.6 V8.4 A2.4 2.4 0 0 1 28.8 6 Z"/>
    <path class="ko" d="M13.4 23.1 Q13.4 24.4 14.7 24.4 L15.1 24.4 Q16.4 24.4 16.4 23.1 L16.4 22.9 Q16.4 21.6 15.1 21.6 L14.7 21.6 Q13.4 21.6 13.4 22.9 Z"/>
    <path class="ko" d="M13.4 30.1 Q13.4 31.4 14.7 31.4 L15.1 31.4 Q16.4 31.4 16.4 30.1 L16.4 29.9 Q16.4 28.6 15.1 28.6 L14.7 28.6 Q13.4 28.6 13.4 29.9 Z"/>
    <path class="ko" d="M13.4 37.1 Q13.4 38.4 14.7 38.4 L15.1 38.4 Q16.4 38.4 16.4 37.1 L16.4 36.9 Q16.4 35.6 15.1 35.6 L14.7 35.6 Q13.4 35.6 13.4 36.9 Z"/>
    <path class="ko" d="M36.4 14.1 Q36.4 15.4 37.7 15.4 L38.1 15.4 Q39.4 15.4 39.4 14.1 L39.4 13.9 Q39.4 12.6 38.1 12.6 L37.7 12.6 Q36.4 12.6 36.4 13.9 Z"/>
    <path class="ko" d="M36.4 22.1 Q36.4 23.4 37.7 23.4 L38.1 23.4 Q39.4 23.4 39.4 22.1 L39.4 21.9 Q39.4 20.6 38.1 20.6 L37.7 20.6 Q36.4 20.6 36.4 21.9 Z"/>
    <path class="ko" d="M36.4 30.1 Q36.4 31.4 37.7 31.4 L38.1 31.4 Q39.4 31.4 39.4 30.1 L39.4 29.9 Q39.4 28.6 38.1 28.6 L37.7 28.6 Q36.4 28.6 36.4 29.9 Z"/>
    <path class="ko" d="M36.4 38.1 Q36.4 39.4 37.7 39.4 L38.1 39.4 Q39.4 39.4 39.4 38.1 L39.4 37.9 Q39.4 36.6 38.1 36.6 L37.7 36.6 Q36.4 36.6 36.4 37.9 Z"/>
    <circle class="ko" cx="9" cy="23" r="1.8"/>
    <circle class="ko" cx="9" cy="30" r="1.8"/>
    <circle class="ko" cx="9" cy="37" r="1.8"/>
    <circle class="ko" cx="32" cy="14" r="1.8"/>
    <circle class="ko" cx="32" cy="22" r="1.8"/>
    <circle class="ko" cx="32" cy="30" r="1.8"/>
    <circle class="ko" cx="32" cy="38" r="1.8"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="tower">
    <path class="s" d="M6 16 H19.2 A2.4 2.4 0 0 1 21.6 18.4 V41.6 A2.4 2.4 0 0 1 19.2 44 H6 A2.4 2.4 0 0 1 3.6 41.6 V18.4 A2.4 2.4 0 0 1 6 16 Z"/>
    <path class="s" d="M28.8 6 H42 A2.4 2.4 0 0 1 44.4 8.4 V41.6 A2.4 2.4 0 0 1 42 44 H28.8 A2.4 2.4 0 0 1 26.4 41.6 V8.4 A2.4 2.4 0 0 1 28.8 6 Z"/>
    <path d="M13.4 23 L16.4 23 M13.4 30 L16.4 30 M13.4 37 L16.4 37 M36.4 14 L39.4 14 M36.4 22 L39.4 22 M36.4 30 L39.4 30 M36.4 38 L39.4 38"/>
    <circle class="dot" cx="9" cy="23" r="1.53"/>
    <circle class="dot" cx="9" cy="30" r="1.53"/>
    <circle class="dot" cx="9" cy="37" r="1.53"/>
    <circle class="dot" cx="32" cy="14" r="1.53"/>
    <circle class="dot" cx="32" cy="22" r="1.53"/>
    <circle class="dot" cx="32" cy="30" r="1.53"/>
    <circle class="dot" cx="32" cy="38" r="1.53"/>
    </g>
    </g>`,
  pen: { 0: [18.8, 6.4], 1: [18.8, 7.4] },
  parts: { all: null, tower: "all" },
  motion: [
    { verb: "press", part: "all", depth: 1.4, sfx: "motor" },
  ],
};
