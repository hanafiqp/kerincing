// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "push-pin", label: "Push pin", group: "School & office", story: "Pinned to the board", color: "#FF5263", accent: "#7C8DB5",
  body: "plastic", size: 0.1,
  glass: { front: ["pin"], back: ["needle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="needle">
    <path class="sh" d="M18.69 27.37 A1.9 1.9 40 0 1 21.6 29.82 L11.96 41.31 A1.9 1.9 40 0 1 9.05 38.87 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M18.69 27.37 A1.9 1.9 40 0 1 21.6 29.82 L11.96 41.31 A1.9 1.9 40 0 1 9.05 38.87 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="pin">
    <path class="sh" d="M30.6 2.13 L44.39 13.7 A2 2 40 0 1 42.97 16.95 L38.16 17.08 L32.7 26.08 L33.44 34.53 A2.4 2.4 40 0 1 29.64 36.57 L10.64 20.63 A2.4 2.4 40 0 1 11.99 16.53 L20.44 15.79 L28.35 8.86 L27.65 4.09 A2 2 40 0 1 30.6 2.13 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M30.6 2.13 L44.39 13.7 A2 2 40 0 1 42.97 16.95 L38.16 17.08 L32.7 26.08 L33.44 34.53 A2.4 2.4 40 0 1 29.64 36.57 L10.64 20.63 A2.4 2.4 40 0 1 11.99 16.53 L20.44 15.79 L28.35 8.86 L27.65 4.09 A2 2 40 0 1 30.6 2.13 Z" fill="#FF5263"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="needle">
    <path class="gap" d="M18.69 27.37 A1.9 1.9 40 0 1 21.6 29.82 L11.96 41.31 A1.9 1.9 40 0 1 9.05 38.87 Z"/>
    <path d="M18.69 27.37 A1.9 1.9 40 0 1 21.6 29.82 L11.96 41.31 A1.9 1.9 40 0 1 9.05 38.87 Z"/>
    </g>
    <g data-part="pin">
    <path class="gap" d="M30.6 2.13 L44.39 13.7 A2 2 40 0 1 42.97 16.95 L38.16 17.08 L32.7 26.08 L33.44 34.53 A2.4 2.4 40 0 1 29.64 36.57 L10.64 20.63 A2.4 2.4 40 0 1 11.99 16.53 L20.44 15.79 L28.35 8.86 L27.65 4.09 A2 2 40 0 1 30.6 2.13 Z"/>
    <path d="M30.6 2.13 L44.39 13.7 A2 2 40 0 1 42.97 16.95 L38.16 17.08 L32.7 26.08 L33.44 34.53 A2.4 2.4 40 0 1 29.64 36.57 L10.64 20.63 A2.4 2.4 40 0 1 11.99 16.53 L20.44 15.79 L28.35 8.86 L27.65 4.09 A2 2 40 0 1 30.6 2.13 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="needle">
    <path class="s ac" d="M18.69 27.37 A1.9 1.9 40 0 1 21.6 29.82 L11.96 41.31 A1.9 1.9 40 0 1 9.05 38.87 Z"/>
    </g>
    <g data-part="pin">
    <path class="s" d="M30.6 2.13 L44.39 13.7 A2 2 40 0 1 42.97 16.95 L38.16 17.08 L32.7 26.08 L33.44 34.53 A2.4 2.4 40 0 1 29.64 36.57 L10.64 20.63 A2.4 2.4 40 0 1 11.99 16.53 L20.44 15.79 L28.35 8.86 L27.65 4.09 A2 2 40 0 1 30.6 2.13 Z"/>
    </g>
    </g>`,
  pen: { 0: "M20.4 28.29 L10.24 40.39", 1: [8.6, 7.4] },
  parts: { all: null, needle: "all", pin: "all" },
  motion: [
    { verb: "slide", part: "all", by: [-2, 2.6], hold: 50, sfx: "click" },
  ],
};
