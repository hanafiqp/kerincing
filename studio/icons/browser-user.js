// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-user", label: "Browser user", group: "World & web", story: "Window clicks, face nods", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M15.26 37.61 V36.24 A6.55 6.55 0 0 1 21.82 30.24 H26.18 A6.55 6.55 0 0 1 32.74 36.24 V37.61 Z" fill="#ffffff"/>
    <g data-part="face">
    <path d="M19.5 23.96 A4.5 4.5 0 1 0 28.5 23.96 A4.5 4.5 0 1 0 19.5 23.96 Z" fill="#ffffff"/>
    </g>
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
    <path class="ko" d="M15.26 37.61 V36.24 A6.55 6.55 0 0 1 21.82 30.24 H26.18 A6.55 6.55 0 0 1 32.74 36.24 V37.61 Z"/>
    <g data-part="face">
    <path class="ko" d="M19.5 23.96 A4.5 4.5 0 1 0 28.5 23.96 A4.5 4.5 0 1 0 19.5 23.96 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M15.26 37.61 V36.24 A6.55 6.55 0 0 1 21.82 30.24 H26.18 A6.55 6.55 0 0 1 32.74 36.24 V37.61 Z"/>
    <g data-part="face">
    <path class="s lt" d="M19.5 23.96 A4.5 4.5 0 1 0 28.5 23.96 A4.5 4.5 0 1 0 19.5 23.96 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window", face: "mark" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { verb: "ring", part: "face", pivot: [24, 28.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
