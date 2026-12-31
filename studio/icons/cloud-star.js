// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-star", label: "Cloud star", group: "Cloud actions", story: "Cloud drifts, star twirls", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M23.6 15.82 L26.89 22.48 L34.23 23.55 L28.92 28.73 L30.17 36.04 L23.6 32.59 L17.03 36.04 L18.28 28.73 L12.97 23.55 L20.31 22.48 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.6 15.82 L26.89 22.48 L34.23 23.55 L28.92 28.73 L30.17 36.04 L23.6 32.59 L17.03 36.04 L18.28 28.73 L12.97 23.55 L20.31 22.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M23.6 15.82 L26.89 22.48 L34.23 23.55 L28.92 28.73 L30.17 36.04 L23.6 32.59 L17.03 36.04 L18.28 28.73 L12.97 23.55 L20.31 22.48 Z"/>
    </g>
    </g>`,
  pen: { 0: [53, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "spin", part: "mark", pivot: [23.6, 27], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
