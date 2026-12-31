// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "browser-bell", label: "Browser bell", group: "World & web", story: "Window clicks, bell rings", color: "#FF6FA5",
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="window">
    <path class="sh" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#c15787" transform="translate(0 1.7)"/>
    <path d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z" fill="#FF6FA5"/>
    <circle cx="10.2" cy="12.6" r="1.7" fill="#fff"/>
    <circle cx="15.8" cy="12.6" r="1.7" fill="#fff"/>
    <path d="M22 14.1 A1.5 1.5 0 0 1 22 11.1 L38 11.1 A1.5 1.5 0 0 1 38 14.1 Z" fill="#ffdfeb"/>
    <g data-part="mark">
    <path d="M20.35 30.33 V27.34 A3.65 3.65 0 0 1 27.65 27.34 V30.33 L28.84 31.72 A.66 .66 0 0 1 28.34 32.81 H19.66 A.66 .66 0 0 1 19.16 31.72 Z" fill="#ffffff"/>
    <path d="M22.48 33.97 H25.52 A1.52 1.52 0 0 1 22.48 33.97 Z" fill="#ffffff"/>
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
    <path class="ko" d="M20.35 30.33 V27.34 A3.65 3.65 0 0 1 27.65 27.34 V30.33 L28.84 31.72 A.66 .66 0 0 1 28.34 32.81 H19.66 A.66 .66 0 0 1 19.16 31.72 Z"/>
    <path class="ko" d="M22.48 33.97 H25.52 A1.52 1.52 0 0 1 22.48 33.97 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="window">
    <path class="s" d="M9 8 H39 A5 5 0 0 1 44 13 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 V13 A5 5 0 0 1 9 8 Z"/>
    <path class="s lt" d="M4 17 H44 V35 A5 5 0 0 1 39 40 H9 A5 5 0 0 1 4 35 Z"/>
    <circle class="dot" cx="10.2" cy="12.6" r="1.4"/>
    <circle class="dot" cx="15.8" cy="12.6" r="1.4"/>
    <g data-part="mark">
    <path class="s lt" d="M20.35 30.33 V27.34 A3.65 3.65 0 0 1 27.65 27.34 V30.33 L28.84 31.72 A.66 .66 0 0 1 28.34 32.81 H19.66 A.66 .66 0 0 1 19.16 31.72 Z"/>
    <path class="s lt" d="M22.48 33.97 H25.52 A1.52 1.52 0 0 1 22.48 33.97 Z"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { window: null, mark: "window" },
  motion: [
    { verb: "press", part: "window", depth: 1.6, sfx: "click" },
    { part: "mark", verb: "ring", pivot: [24, 28.6], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
