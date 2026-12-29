// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "mallet", label: "Mallet", group: "More tools", story: "Taps it into place", color: "#C98A3A", accent: "#8A5636",
  body: "wood", size: 1.4,
  glass: { front: ["head"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M20.23 19.31 L20.89 18.86 A2.6 2.6 -35 0 1 24.51 19.49 L37.01 37.35 A2.6 2.6 -35 0 1 36.37 40.97 L35.72 41.43 A2.6 2.6 -35 0 1 32.1 40.79 L19.59 22.94 A2.6 2.6 -35 0 1 20.23 19.31 Z" fill="#6a4534" transform="translate(0 1.6)"/>
    <path d="M20.23 19.31 L20.89 18.86 A2.6 2.6 -35 0 1 24.51 19.49 L37.01 37.35 A2.6 2.6 -35 0 1 36.37 40.97 L35.72 41.43 A2.6 2.6 -35 0 1 32.1 40.79 L19.59 22.94 A2.6 2.6 -35 0 1 20.23 19.31 Z" fill="#8A5636"/>
    </g>
    <g data-part="head">
    <path class="sh" d="M3.52 13.93 L21.54 1.31 A5 5 -35 0 1 28.5 2.54 L32.52 8.27 A5 5 -35 0 1 31.29 15.23 L13.27 27.85 A5 5 -35 0 1 6.3 26.62 L2.29 20.89 A5 5 -35 0 1 3.52 13.93 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M3.52 13.93 L21.54 1.31 A5 5 -35 0 1 28.5 2.54 L32.52 8.27 A5 5 -35 0 1 31.29 15.23 L13.27 27.85 A5 5 -35 0 1 6.3 26.62 L2.29 20.89 A5 5 -35 0 1 3.52 13.93 Z" fill="#C98A3A"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M20.23 19.31 L20.89 18.86 A2.6 2.6 -35 0 1 24.51 19.49 L37.01 37.35 A2.6 2.6 -35 0 1 36.37 40.97 L35.72 41.43 A2.6 2.6 -35 0 1 32.1 40.79 L19.59 22.94 A2.6 2.6 -35 0 1 20.23 19.31 Z"/>
    <path d="M20.23 19.31 L20.89 18.86 A2.6 2.6 -35 0 1 24.51 19.49 L37.01 37.35 A2.6 2.6 -35 0 1 36.37 40.97 L35.72 41.43 A2.6 2.6 -35 0 1 32.1 40.79 L19.59 22.94 A2.6 2.6 -35 0 1 20.23 19.31 Z"/>
    </g>
    <g data-part="head">
    <path class="gap" d="M3.52 13.93 L21.54 1.31 A5 5 -35 0 1 28.5 2.54 L32.52 8.27 A5 5 -35 0 1 31.29 15.23 L13.27 27.85 A5 5 -35 0 1 6.3 26.62 L2.29 20.89 A5 5 -35 0 1 3.52 13.93 Z"/>
    <path d="M3.52 13.93 L21.54 1.31 A5 5 -35 0 1 28.5 2.54 L32.52 8.27 A5 5 -35 0 1 31.29 15.23 L13.27 27.85 A5 5 -35 0 1 6.3 26.62 L2.29 20.89 A5 5 -35 0 1 3.52 13.93 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M20.23 19.31 L20.89 18.86 A2.6 2.6 -35 0 1 24.51 19.49 L37.01 37.35 A2.6 2.6 -35 0 1 36.37 40.97 L35.72 41.43 A2.6 2.6 -35 0 1 32.1 40.79 L19.59 22.94 A2.6 2.6 -35 0 1 20.23 19.31 Z"/>
    </g>
    <g data-part="head">
    <path class="s" d="M3.52 13.93 L21.54 1.31 A5 5 -35 0 1 28.5 2.54 L32.52 8.27 A5 5 -35 0 1 31.29 15.23 L13.27 27.85 A5 5 -35 0 1 6.3 26.62 L2.29 20.89 A5 5 -35 0 1 3.52 13.93 Z"/>
    </g>
    </g>`,
  parts: { all: null, handle: "all", head: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [36, 42], amp: -15, cycles: 1, tone: "none", sfx: "chop" },
  ],
};
