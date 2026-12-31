// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-home", label: "Browser home", group: "World & web", story: "Window clicks, house hops", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M23.1 23.24 Q24 22.49 24.9 23.24 L29.62 27.27 Q30.11 27.69 29.5 27.9 L28.8 28.13 Q28.55 28.21 28.55 28.47 L28.55 32.5 Q28.55 33.8 27.25 33.8 L20.75 33.8 Q19.45 33.8 19.45 32.5 L19.45 28.47 Q19.45 28.21 19.2 28.13 L18.5 27.9 Q17.89 27.69 18.38 27.27 Z M22.63 33.8 Q22.63 33.8 22.63 33.8 L25.37 33.8 Q25.37 33.8 25.37 33.8 L25.37 30.81 Q25.37 29.77 24.32 29.77 L23.68 29.77 Q22.63 29.77 22.63 30.81 Z" fill="#ffffff"/>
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
    <path class="ko" d="M23.1 23.24 Q24 22.49 24.9 23.24 L29.62 27.27 Q30.11 27.69 29.5 27.9 L28.8 28.13 Q28.55 28.21 28.55 28.47 L28.55 32.5 Q28.55 33.8 27.25 33.8 L20.75 33.8 Q19.45 33.8 19.45 32.5 L19.45 28.47 Q19.45 28.21 19.2 28.13 L18.5 27.9 Q17.89 27.69 18.38 27.27 Z M22.63 33.8 Q22.63 33.8 22.63 33.8 L25.37 33.8 Q25.37 33.8 25.37 33.8 L25.37 30.81 Q25.37 29.77 24.32 29.77 L23.68 29.77 Q22.63 29.77 22.63 30.81 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M23.1 23.24 Q24 22.49 24.9 23.24 L29.62 27.27 Q30.11 27.69 29.5 27.9 L28.8 28.13 Q28.55 28.21 28.55 28.47 L28.55 32.5 Q28.55 33.8 27.25 33.8 L20.75 33.8 Q19.45 33.8 19.45 32.5 L19.45 28.47 Q19.45 28.21 19.2 28.13 L18.5 27.9 Q17.89 27.69 18.38 27.27 Z"/>
    <path class="s" d="M22.63 33.8 Q22.63 33.8 22.63 33.8 L25.37 33.8 Q25.37 33.8 25.37 33.8 L25.37 30.81 Q25.37 29.77 24.32 29.77 L23.68 29.77 Q22.63 29.77 22.63 30.81 Z"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "knock", origin: "50% 100%", delay: 150 },
  ],
};
