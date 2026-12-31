// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-clock", label: "Cloud clock", group: "Cloud actions", story: "Cloud drifts, hands tick", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M15.02 26.4 A8.58 8.58 0 1 0 32.18 26.4 A8.58 8.58 0 1 0 15.02 26.4 Z" fill="#d8ebfc"/>
    <g data-part="hands">
    <path d="M24.7 26.4 A1.1 1.1 0 0 1 22.5 26.4 L22.5 21.94 A1.1 1.1 0 0 1 24.7 21.94 Z" fill="#3d80c0"/>
    <path d="M23.09 27.37 A1.1 1.1 0 0 1 24.11 25.43 L27.37 27.14 A1.1 1.1 0 0 1 26.35 29.09 Z" fill="#3d80c0"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M15.02 26.4 A8.58 8.58 0 1 0 32.18 26.4 A8.58 8.58 0 1 0 15.02 26.4 Z"/>
    <g data-part="hands">
    <path d="M25.1 26.4 A1.5 1.5 0 0 1 22.1 26.4 L22.1 21.94 A1.5 1.5 0 0 1 25.1 21.94 Z"/>
    <path d="M22.9 27.73 A1.5 1.5 0 0 1 24.3 25.07 L27.56 26.79 A1.5 1.5 0 0 1 26.16 29.44 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <circle class="s lt" cx="23.6" cy="26.4" r="8.58"/>
    <g data-part="hands">
    <path d="M23.6 21.94 V26.4 L26.86 28.12"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [51.8, 7.4] },
  parts: { cloud: null, mark: "cloud", hands: "mark" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "spin", part: "hands", pivot: [23.6, 26.4], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
