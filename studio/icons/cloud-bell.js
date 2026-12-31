// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-bell", label: "Cloud bell", group: "Cloud actions", story: "Cloud drifts, bell rings", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M19.95 28.13 V25.14 A3.65 3.65 0 0 1 27.25 25.14 V28.13 L28.44 29.52 A.66 .66 0 0 1 27.94 30.61 H19.26 A.66 .66 0 0 1 18.76 29.52 Z" fill="#d8ebfc"/>
    <path d="M22.08 31.77 H25.12 A1.52 1.52 0 0 1 22.08 31.77 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.95 28.13 V25.14 A3.65 3.65 0 0 1 27.25 25.14 V28.13 L28.44 29.52 A.66 .66 0 0 1 27.94 30.61 H19.26 A.66 .66 0 0 1 18.76 29.52 Z"/>
    <path class="ko" d="M22.08 31.77 H25.12 A1.52 1.52 0 0 1 22.08 31.77 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M19.95 28.13 V25.14 A3.65 3.65 0 0 1 27.25 25.14 V28.13 L28.44 29.52 A.66 .66 0 0 1 27.94 30.61 H19.26 A.66 .66 0 0 1 18.76 29.52 Z"/>
    <path class="s lt" d="M22.08 31.77 H25.12 A1.52 1.52 0 0 1 22.08 31.77 Z"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { part: "mark", verb: "ring", pivot: [23.6, 26.4], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150 },
  ],
};
