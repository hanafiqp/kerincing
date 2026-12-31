// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-warning", label: "Cloud warning", group: "Cloud actions", story: "Cloud drifts, warning wobbles", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M21.85 19.85 A1.75 1.75 0 0 1 25.35 19.85 L25.35 27.49 A1.75 1.75 0 0 1 21.85 27.49 Z" fill="#d8ebfc"/>
    <path d="M21.57 32.64 A2.03 2.03 0 1 0 25.63 32.64 A2.03 2.03 0 1 0 21.57 32.64 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M21.85 19.85 A1.75 1.75 0 0 1 25.35 19.85 L25.35 27.49 A1.75 1.75 0 0 1 21.85 27.49 Z"/>
    <path class="ko" d="M21.57 32.64 A2.03 2.03 0 1 0 25.63 32.64 A2.03 2.03 0 1 0 21.57 32.64 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M23.6 19.85 L23.6 27.49"/>
    <circle class="dot" cx="23.6" cy="32.64" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "ring", part: "mark", pivot: [23.6, 34.2], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150 },
  ],
};
