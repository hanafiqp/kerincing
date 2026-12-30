// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-code", label: "Browser code", group: "Browser & web", story: "Window clicks, brackets type", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M19.78 22.86 A1.75 1.75 0 0 1 22.29 25.29 L17.93 29.82 A1.75 1.75 0 0 1 15.41 27.38 Z" fill="#ffffff"/>
    <path d="M15.41 29.82 A1.75 1.75 0 0 1 17.93 27.38 L22.29 31.91 A1.75 1.75 0 0 1 19.78 34.34 Z" fill="#ffffff"/>
    <path d="M25.71 25.29 A1.75 1.75 0 0 1 28.22 22.86 L32.59 27.38 A1.75 1.75 0 0 1 30.07 29.82 Z" fill="#ffffff"/>
    <path d="M30.07 27.38 A1.75 1.75 0 0 1 32.59 29.82 L28.22 34.34 A1.75 1.75 0 0 1 25.71 31.91 Z" fill="#ffffff"/>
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
    <path class="ko" d="M19.78 22.86 A1.75 1.75 0 0 1 22.29 25.29 L17.93 29.82 A1.75 1.75 0 0 1 15.41 27.38 Z"/>
    <path class="ko" d="M15.41 29.82 A1.75 1.75 0 0 1 17.93 27.38 L22.29 31.91 A1.75 1.75 0 0 1 19.78 34.34 Z"/>
    <path class="ko" d="M25.71 25.29 A1.75 1.75 0 0 1 28.22 22.86 L32.59 27.38 A1.75 1.75 0 0 1 30.07 29.82 Z"/>
    <path class="ko" d="M30.07 27.38 A1.75 1.75 0 0 1 32.59 29.82 L28.22 34.34 A1.75 1.75 0 0 1 25.71 31.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M21.04 24.08 L16.67 28.6 L21.04 33.12 M26.96 24.08 L31.33 28.6 L26.96 33.12"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "typing", beats: 2, gap: 190, delay: 150 },
  ],
};
