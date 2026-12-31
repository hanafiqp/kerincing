// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-edit", label: "Browser edit", group: "World & web", story: "Window clicks, pencil scribbles", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M15.73 36.87 L16.22 30.75 L27.31 19.67 Q29.13 17.85 30.95 19.67 L32.93 21.65 Q34.75 23.47 32.93 25.29 L21.85 36.38 Z" fill="#ffffff"/>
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
    <path class="ko" d="M15.73 36.87 L16.22 30.75 L27.31 19.67 Q29.13 17.85 30.95 19.67 L32.93 21.65 Q34.75 23.47 32.93 25.29 L21.85 36.38 Z"/>
    <path d="M24.52 22.79 A.9 .9 0 0 1 25.8 21.51 L31.09 26.8 A.9 .9 0 0 1 29.81 28.08 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M15.73 36.87 L16.22 30.75 L27.31 19.67 Q29.13 17.85 30.95 19.67 L32.93 21.65 Q34.75 23.47 32.93 25.29 L21.85 36.38 Z"/>
    <path class="dt" d="M16.22 30.75 L21.85 36.38"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { verb: "ring", part: "mark", pivot: [31.020000000000003, 21.58], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150 },
  ],
};
