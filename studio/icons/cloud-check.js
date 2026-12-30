// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-check", label: "Cloud check", group: "Cloud & servers", story: "Cloud drifts, check lands", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M16.28 28.11 A1.75 1.75 0 0 1 18.75 25.63 L22.81 29.69 A1.75 1.75 0 0 1 20.33 32.16 Z" fill="#d8ebfc"/>
    <path d="M22.86 32.1 A1.75 1.75 0 0 1 20.28 29.74 L28.39 20.85 A1.75 1.75 0 0 1 30.98 23.21 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.28 28.11 A1.75 1.75 0 0 1 18.75 25.63 L22.81 29.69 A1.75 1.75 0 0 1 20.33 32.16 Z"/>
    <path class="ko" d="M22.86 32.1 A1.75 1.75 0 0 1 20.28 29.74 L28.39 20.85 A1.75 1.75 0 0 1 30.98 23.21 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M17.52 26.87 L21.57 30.92 L29.68 22.03"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150 },
  ],
};
