// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-x", label: "Cloud x", group: "Cloud & servers", story: "Cloud drifts, x shakes no", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M17.84 23.11 A1.75 1.75 0 0 1 20.31 20.64 L29.36 29.69 A1.75 1.75 0 0 1 26.89 32.16 Z" fill="#d8ebfc"/>
    <path d="M26.89 20.64 A1.75 1.75 0 0 1 29.36 23.11 L20.31 32.16 A1.75 1.75 0 0 1 17.84 29.69 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.84 23.11 A1.75 1.75 0 0 1 20.31 20.64 L29.36 29.69 A1.75 1.75 0 0 1 26.89 32.16 Z"/>
    <path class="ko" d="M26.89 20.64 A1.75 1.75 0 0 1 29.36 23.11 L20.31 32.16 A1.75 1.75 0 0 1 17.84 29.69 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M19.08 21.88 L28.12 30.92 M28.12 21.88 L19.08 30.92"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "ring", part: "mark", pivot: [23.6, 26.4], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
