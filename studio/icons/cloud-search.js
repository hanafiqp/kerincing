// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-search", label: "Cloud search", group: "Cloud & servers", story: "Cloud drifts, lens looks round", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M26.36 31.85 A1.9 1.9 0 0 1 29.05 29.16 L33.52 33.64 A1.9 1.9 0 0 1 30.84 36.32 Z" fill="#d8ebfc"/>
    <path d="M15.28 24.84 A6.76 6.76 0 1 0 28.8 24.84 A6.76 6.76 0 1 0 15.28 24.84 Z" fill="#d8ebfc"/>
    <path d="M18.12 24.84 A3.92 3.92 0 1 0 25.96 24.84 A3.92 3.92 0 1 0 18.12 24.84 Z" fill="#4DA6F2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M26.36 31.85 A1.9 1.9 0 0 1 29.05 29.16 L33.52 33.64 A1.9 1.9 0 0 1 30.84 36.32 Z"/>
    <path class="ko" d="M15.28 24.84 A6.76 6.76 0 1 0 28.8 24.84 A6.76 6.76 0 1 0 15.28 24.84 Z"/>
    <path d="M18.32 24.84 A3.72 3.72 0 1 0 25.76 24.84 A3.72 3.72 0 1 0 18.32 24.84 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M26.91 29.71 L32.18 34.98"/>
    <circle class="s lt" cx="22.04" cy="24.84" r="6.76"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150 },
  ],
};
