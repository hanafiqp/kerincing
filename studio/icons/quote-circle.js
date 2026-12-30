// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "quote-circle", label: "Quote circle", group: "Basic circles", story: "Button swells, quotes hop", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M15.39 24.84 V21.06 A5.04 5.04 0 0 1 20.43 16.44 V19.8 A2.52 2.52 0 0 0 18.75 21.48 H20.64 A1.89 1.89 0 0 1 22.53 23.37 V28.2 A1.89 1.89 0 0 1 20.64 30.09 H17.28 A1.89 1.89 0 0 1 15.39 28.2 Z" fill="#ffdfeb"/>
    <path d="M25.26 24.84 V21.06 A5.04 5.04 0 0 1 30.3 16.44 V19.8 A2.52 2.52 0 0 0 28.62 21.48 H30.51 A1.89 1.89 0 0 1 32.4 23.37 V28.2 A1.89 1.89 0 0 1 30.51 30.09 H27.15 A1.89 1.89 0 0 1 25.26 28.2 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.39 24.84 V21.06 A5.04 5.04 0 0 1 20.43 16.44 V19.8 A2.52 2.52 0 0 0 18.75 21.48 H20.64 A1.89 1.89 0 0 1 22.53 23.37 V28.2 A1.89 1.89 0 0 1 20.64 30.09 H17.28 A1.89 1.89 0 0 1 15.39 28.2 Z"/>
    <path class="ko" d="M25.26 24.84 V21.06 A5.04 5.04 0 0 1 30.3 16.44 V19.8 A2.52 2.52 0 0 0 28.62 21.48 H30.51 A1.89 1.89 0 0 1 32.4 23.37 V28.2 A1.89 1.89 0 0 1 30.51 30.09 H27.15 A1.89 1.89 0 0 1 25.26 28.2 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M15.39 24.84 V21.06 A5.04 5.04 0 0 1 20.43 16.44 V19.8 A2.52 2.52 0 0 0 18.75 21.48 H20.64 A1.89 1.89 0 0 1 22.53 23.37 V28.2 A1.89 1.89 0 0 1 20.64 30.09 H17.28 A1.89 1.89 0 0 1 15.39 28.2 Z"/>
    <path class="s lt" d="M25.26 24.84 V21.06 A5.04 5.04 0 0 1 30.3 16.44 V19.8 A2.52 2.52 0 0 0 28.62 21.48 H30.51 A1.89 1.89 0 0 1 32.4 23.37 V28.2 A1.89 1.89 0 0 1 30.51 30.09 H27.15 A1.89 1.89 0 0 1 25.26 28.2 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 150, sfx: "pair", delay: 150 },
  ],
};
