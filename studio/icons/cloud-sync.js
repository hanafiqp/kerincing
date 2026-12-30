// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-sync", label: "Cloud sync", group: "Cloud & servers", story: "Cloud drifts, arrows turn", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M16.05 22.04 A8.72 8.72 0 0 1 31.89 23.71 L29.15 24.6 A5.84 5.84 0 0 0 18.54 23.48 Z" fill="#d8ebfc"/>
    <path d="M31.15 30.76 A8.72 8.72 0 0 1 15.31 29.09 L18.05 28.2 A5.84 5.84 0 0 0 28.66 29.32 Z" fill="#d8ebfc"/>
    <path d="M26.98 25.17 L33.9 22.65 L30.35 29.13 Z" fill="#d8ebfc"/>
    <path d="M20.22 27.63 L13.3 30.15 L16.85 23.67 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.91 21.96 A8.88 8.88 0 0 1 32.05 23.66 L29 24.64 A5.68 5.68 0 0 0 18.68 23.56 Z"/>
    <path class="ko" d="M31.29 30.84 A8.88 8.88 0 0 1 15.15 29.14 L18.2 28.16 A5.68 5.68 0 0 0 28.52 29.24 Z"/>
    <path class="ko" d="M26.98 25.17 L33.9 22.65 L30.35 29.13 Z"/>
    <path class="ko" d="M20.22 27.63 L13.3 30.15 L16.85 23.67 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M16.76 23.91 A7.28 7.28 0 0 1 30.86 26.91 M33.97 22.21 L30.86 26.91 L26.98 24.45 M30.44 28.89 A7.28 7.28 0 0 1 16.34 25.89 M13.23 30.59 L16.34 25.89 L20.22 28.35"/>
    </g>
    </g>`,
  pen: { 0: [51.8, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "spin", part: "mark", pivot: [23.6, 26.4], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
