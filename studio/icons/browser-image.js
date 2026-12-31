// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-image", label: "Browser image", group: "World & web", story: "Window clicks, picture pops", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M19.97 23.66 H28.03 A1.95 1.95 0 0 1 29.98 25.61 V31.59 A1.95 1.95 0 0 1 28.03 33.54 H19.97 A1.95 1.95 0 0 1 18.02 31.59 V25.61 A1.95 1.95 0 0 1 19.97 23.66 Z M25.23 26.52 A1.23 1.23 0 1 0 27.7 26.52 A1.23 1.23 0 1 0 25.23 26.52 Z M27.77 30.81 Q28.41 30.21 27.82 29.57 L26.41 28.06 Q26.13 27.76 25.84 28.03 L25.11 28.69 Q24.81 28.95 24.53 28.67 L22.91 27.05 Q22.62 26.77 22.38 27.08 L20.09 29.97 Q19.54 30.66 20.23 31.2 L20.23 31.2 Q20.92 31.74 21.46 31.06 L22.53 29.71 Q22.78 29.39 23.06 29.68 L24.47 31.08 Q24.75 31.37 25.05 31.1 L25.73 30.48 Q26.03 30.22 26.3 30.51 L26.58 30.81 Q27.13 31.41 27.72 30.85 Z" fill="#ffffff"/>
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
    <path class="ko" d="M19.97 23.66 H28.03 A1.95 1.95 0 0 1 29.98 25.61 V31.59 A1.95 1.95 0 0 1 28.03 33.54 H19.97 A1.95 1.95 0 0 1 18.02 31.59 V25.61 A1.95 1.95 0 0 1 19.97 23.66 Z M25.23 26.52 A1.23 1.23 0 1 0 27.7 26.52 A1.23 1.23 0 1 0 25.23 26.52 Z M27.77 30.81 Q28.41 30.21 27.82 29.57 L26.41 28.06 Q26.13 27.76 25.84 28.03 L25.11 28.69 Q24.81 28.95 24.53 28.67 L22.91 27.05 Q22.62 26.77 22.38 27.08 L20.09 29.97 Q19.54 30.66 20.23 31.2 L20.23 31.2 Q20.92 31.74 21.46 31.06 L22.53 29.71 Q22.78 29.39 23.06 29.68 L24.47 31.08 Q24.75 31.37 25.05 31.1 L25.73 30.48 Q26.03 30.22 26.3 30.51 L26.58 30.81 Q27.13 31.41 27.72 30.85 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M19.97 23.66 H28.03 A1.95 1.95 0 0 1 29.98 25.61 V31.59 A1.95 1.95 0 0 1 28.03 33.54 H19.97 A1.95 1.95 0 0 1 18.02 31.59 V25.61 A1.95 1.95 0 0 1 19.97 23.66 Z"/>
    <path class="s" d="M25.23 26.52 A1.23 1.23 0 1 0 27.7 26.52 A1.23 1.23 0 1 0 25.23 26.52 Z"/>
    <path d="M20.23 31.2 L22.7 28.08 L24.78 30.16 L26.08 28.99 L27.77 30.81"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "shutter", delay: 150 },
  ],
};
