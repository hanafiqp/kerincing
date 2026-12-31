// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-music", label: "Cloud music", group: "Cloud actions", story: "Cloud drifts, note dances", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M19.7 32.12 V19.9 L32.18 18.08 V30.3 H28.8 V23.02 L22.82 24.06 V32.12 Z" fill="#d8ebfc"/>
    <path d="M15.02 32.12 A3.38 3.38 0 1 0 21.78 32.12 A3.38 3.38 0 1 0 15.02 32.12 Z" fill="#d8ebfc"/>
    <path d="M25.42 30.3 A3.38 3.38 0 1 0 32.18 30.3 A3.38 3.38 0 1 0 25.42 30.3 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.7 32.12 V19.9 L32.18 18.08 V30.3 H28.8 V23.02 L22.82 24.06 V32.12 Z"/>
    <path class="ko" d="M15.02 32.12 A3.38 3.38 0 1 0 21.78 32.12 A3.38 3.38 0 1 0 15.02 32.12 Z"/>
    <path class="ko" d="M25.42 30.3 A3.38 3.38 0 1 0 32.18 30.3 A3.38 3.38 0 1 0 25.42 30.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M21.26 32.12 V21.2 L31.66 19.38 V30.3"/>
    <path class="s lt" d="M15.02 32.12 A3.38 3.38 0 1 0 21.78 32.12 A3.38 3.38 0 1 0 15.02 32.12 Z"/>
    <path class="s lt" d="M25.42 30.3 A3.38 3.38 0 1 0 32.18 30.3 A3.38 3.38 0 1 0 25.42 30.3 Z"/>
    </g>
    </g>`,
  pen: { 0: [48.8, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "ring", part: "mark", pivot: [23.6, 34.2], amp: 14, cycles: 3, tone: "none", sfx: "music", delay: 150 },
  ],
};
