// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-plus", label: "Cloud plus", group: "Cloud & servers", story: "Cloud drifts, plus spins in", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M17.52 28.15 A1.75 1.75 0 0 1 17.52 24.65 L29.68 24.65 A1.75 1.75 0 0 1 29.68 28.15 Z" fill="#d8ebfc"/>
    <path d="M21.85 20.32 A1.75 1.75 0 0 1 25.35 20.32 L25.35 32.48 A1.75 1.75 0 0 1 21.85 32.48 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.52 28.15 A1.75 1.75 0 0 1 17.52 24.65 L29.68 24.65 A1.75 1.75 0 0 1 29.68 28.15 Z"/>
    <path class="ko" d="M21.85 20.32 A1.75 1.75 0 0 1 25.35 20.32 L25.35 32.48 A1.75 1.75 0 0 1 21.85 32.48 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M17.52 26.4 L29.68 26.4 M23.6 20.32 L23.6 32.48"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "spin", part: "mark", pivot: [23.6, 26.4], turns: 1, duration: 520, sfx: "add", delay: 150 },
  ],
};
