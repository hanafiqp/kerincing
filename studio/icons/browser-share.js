// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-share", label: "Browser share", group: "World & web", story: "Window clicks, share spreads", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M27.77 24.7 Q27.29 23.77 26.35 24.25 L18.66 28.23 Q17.94 28.6 18.66 28.97 L26.35 32.95 Q27.29 33.43 27.77 32.5 L27.77 32.5 Q28.25 31.57 27.32 31.08 L23.23 28.97 Q22.52 28.6 23.23 28.23 L27.32 26.12 Q28.25 25.63 27.77 24.7 Z" fill="#ffffff"/>
    <path d="M25.75 24.7 A2.02 2.02 0 1 0 29.79 24.7 A2.02 2.02 0 1 0 25.75 24.7 Z" fill="#ffffff"/>
    <path d="M18.21 28.6 A2.02 2.02 0 1 0 22.25 28.6 A2.02 2.02 0 1 0 18.21 28.6 Z" fill="#ffffff"/>
    <path d="M25.75 32.5 A2.02 2.02 0 1 0 29.79 32.5 A2.02 2.02 0 1 0 25.75 32.5 Z" fill="#ffffff"/>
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
    <path class="ko" d="M27.77 24.7 Q27.29 23.77 26.35 24.25 L18.66 28.23 Q17.94 28.6 18.66 28.97 L26.35 32.95 Q27.29 33.43 27.77 32.5 L27.77 32.5 Q28.25 31.57 27.32 31.08 L23.23 28.97 Q22.52 28.6 23.23 28.23 L27.32 26.12 Q28.25 25.63 27.77 24.7 Z"/>
    <path class="ko" d="M25.75 24.7 A2.02 2.02 0 1 0 29.79 24.7 A2.02 2.02 0 1 0 25.75 24.7 Z"/>
    <path class="ko" d="M18.21 28.6 A2.02 2.02 0 1 0 22.25 28.6 A2.02 2.02 0 1 0 18.21 28.6 Z"/>
    <path class="ko" d="M25.75 32.5 A2.02 2.02 0 1 0 29.79 32.5 A2.02 2.02 0 1 0 25.75 32.5 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path d="M27.77 24.7 L20.23 28.6 L27.77 32.5"/>
    <circle class="s lt" cx="27.77" cy="24.7" r="1.81"/>
    <circle class="s lt" cx="20.23" cy="28.6" r="1.81"/>
    <circle class="s lt" cx="27.77" cy="32.5" r="1.81"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
