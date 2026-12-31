// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-mail", label: "Browser mail", group: "World & web", story: "Window clicks, letter hops", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M19.71 24.18 H28.29 A1.56 1.56 0 0 1 29.85 25.74 V31.46 A1.56 1.56 0 0 1 28.29 33.02 H19.71 A1.56 1.56 0 0 1 18.15 31.46 V25.74 A1.56 1.56 0 0 1 19.71 24.18 Z M27.77 26.78 Q27.11 25.92 26.25 26.57 L24.32 28.04 Q24 28.28 23.68 28.04 L21.75 26.57 Q20.89 25.92 20.23 26.78 L20.23 26.78 Q19.57 27.64 20.44 28.3 L23.68 30.76 Q24 31 24.32 30.76 L27.56 28.3 Q28.43 27.64 27.77 26.78 Z" fill="#ffffff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="window">
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="ko" d="M4 16.2 H44 V18.4 H4 Z"/>
    <circle class="ko" cx="10.2" cy="12.4" r="1.7"/>
    <circle class="ko" cx="15.8" cy="12.4" r="1.7"/>
    <g data-part="mark">
    <path class="ko" d="M19.71 24.18 H28.29 A1.56 1.56 0 0 1 29.85 25.74 V31.46 A1.56 1.56 0 0 1 28.29 33.02 H19.71 A1.56 1.56 0 0 1 18.15 31.46 V25.74 A1.56 1.56 0 0 1 19.71 24.18 Z M27.77 26.78 Q27.11 25.92 26.25 26.57 L24.32 28.04 Q24 28.28 23.68 28.04 L21.75 26.57 Q20.89 25.92 20.23 26.78 L20.23 26.78 Q19.57 27.64 20.44 28.3 L23.68 30.76 Q24 31 24.32 30.76 L27.56 28.3 Q28.43 27.64 27.77 26.78 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M19.71 24.18 H28.29 A1.56 1.56 0 0 1 29.85 25.74 V31.46 A1.56 1.56 0 0 1 28.29 33.02 H19.71 A1.56 1.56 0 0 1 18.15 31.46 V25.74 A1.56 1.56 0 0 1 19.71 24.18 Z"/>
    <path d="M20.23 26.78 L24 29.64 L27.77 26.78"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
