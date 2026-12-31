// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-user", label: "Cloud user", group: "Cloud actions", story: "Cloud drifts, face nods", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M14.86 35.41 V34.04 A6.55 6.55 0 0 1 21.42 28.04 H25.78 A6.55 6.55 0 0 1 32.34 34.04 V35.41 Z" fill="#d8ebfc"/>
    <g data-part="face">
    <path d="M19.1 21.76 A4.5 4.5 0 1 0 28.1 21.76 A4.5 4.5 0 1 0 19.1 21.76 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M14.86 35.41 V34.04 A6.55 6.55 0 0 1 21.42 28.04 H25.78 A6.55 6.55 0 0 1 32.34 34.04 V35.41 Z"/>
    <g data-part="face">
    <path class="ko" d="M19.1 21.76 A4.5 4.5 0 1 0 28.1 21.76 A4.5 4.5 0 1 0 19.1 21.76 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M14.86 35.41 V34.04 A6.55 6.55 0 0 1 21.42 28.04 H25.78 A6.55 6.55 0 0 1 32.34 34.04 V35.41 Z"/>
    <g data-part="face">
    <path class="s lt" d="M19.1 21.76 A4.5 4.5 0 1 0 28.1 21.76 A4.5 4.5 0 1 0 19.1 21.76 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud", face: "mark" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { verb: "ring", part: "face", pivot: [23.6, 26.4], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
