// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-folder", label: "Cloud folder", group: "Cloud actions", story: "Cloud drifts, folder hops", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M17.62 23.02 Q17.62 21.59 19.05 21.59 L21.26 21.59 Q21.91 21.59 22.35 22.07 L23.12 22.9 Q23.47 23.28 23.99 23.28 L28.15 23.28 Q29.58 23.28 29.58 24.71 L29.58 29.78 Q29.58 31.34 28.02 31.34 L19.18 31.34 Q17.62 31.34 17.62 29.78 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.62 23.02 Q17.62 21.59 19.05 21.59 L21.26 21.59 Q21.91 21.59 22.35 22.07 L23.12 22.9 Q23.47 23.28 23.99 23.28 L28.15 23.28 Q29.58 23.28 29.58 24.71 L29.58 29.78 Q29.58 31.34 28.02 31.34 L19.18 31.34 Q17.62 31.34 17.62 29.78 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M17.62 23.02 Q17.62 21.59 19.05 21.59 L21.26 21.59 Q21.91 21.59 22.35 22.07 L23.12 22.9 Q23.47 23.28 23.99 23.28 L28.15 23.28 Q29.58 23.28 29.58 24.71 L29.58 29.78 Q29.58 31.34 28.02 31.34 L19.18 31.34 Q17.62 31.34 17.62 29.78 Z"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "tuck", delay: 150 },
  ],
};
