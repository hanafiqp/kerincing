// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-code", label: "Cloud code", group: "Cloud & servers", story: "Cloud drifts, brackets type", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M19.38 20.66 A1.75 1.75 0 0 1 21.89 23.09 L17.53 27.62 A1.75 1.75 0 0 1 15.01 25.18 Z" fill="#d8ebfc"/>
    <path d="M15.01 27.62 A1.75 1.75 0 0 1 17.53 25.18 L21.89 29.71 A1.75 1.75 0 0 1 19.38 32.14 Z" fill="#d8ebfc"/>
    <path d="M25.31 23.09 A1.75 1.75 0 0 1 27.82 20.66 L32.19 25.18 A1.75 1.75 0 0 1 29.67 27.62 Z" fill="#d8ebfc"/>
    <path d="M29.67 25.18 A1.75 1.75 0 0 1 32.19 27.62 L27.82 32.14 A1.75 1.75 0 0 1 25.31 29.71 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.38 20.66 A1.75 1.75 0 0 1 21.89 23.09 L17.53 27.62 A1.75 1.75 0 0 1 15.01 25.18 Z"/>
    <path class="ko" d="M15.01 27.62 A1.75 1.75 0 0 1 17.53 25.18 L21.89 29.71 A1.75 1.75 0 0 1 19.38 32.14 Z"/>
    <path class="ko" d="M25.31 23.09 A1.75 1.75 0 0 1 27.82 20.66 L32.19 25.18 A1.75 1.75 0 0 1 29.67 27.62 Z"/>
    <path class="ko" d="M29.67 25.18 A1.75 1.75 0 0 1 32.19 27.62 L27.82 32.14 A1.75 1.75 0 0 1 25.31 29.71 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M20.64 21.88 L16.27 26.4 L20.64 30.92 M26.56 21.88 L30.93 26.4 L26.56 30.92"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
