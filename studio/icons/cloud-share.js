// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "cloud-share", label: "Cloud share", group: "Cloud actions", story: "Cloud drifts, share spreads", color: "#4DA6F2",
  body: "cloth", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cloud">
    <path class="sh" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#3d80c0" transform="translate(0 1.8)"/>
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z" fill="#4DA6F2"/>
    <g data-part="mark">
    <path d="M27.37 22.5 Q26.89 21.57 25.95 22.05 L18.26 26.03 Q17.54 26.4 18.26 26.77 L25.95 30.75 Q26.89 31.23 27.37 30.3 L27.37 30.3 Q27.85 29.37 26.92 28.88 L22.83 26.77 Q22.12 26.4 22.83 26.03 L26.92 23.92 Q27.85 23.43 27.37 22.5 Z" fill="#d8ebfc"/>
    <path d="M25.36 22.5 A2.02 2.02 0 1 0 29.39 22.5 A2.02 2.02 0 1 0 25.36 22.5 Z" fill="#d8ebfc"/>
    <path d="M17.82 26.4 A2.02 2.02 0 1 0 21.85 26.4 A2.02 2.02 0 1 0 17.82 26.4 Z" fill="#d8ebfc"/>
    <path d="M25.36 30.3 A2.02 2.02 0 1 0 29.39 30.3 A2.02 2.02 0 1 0 25.36 30.3 Z" fill="#d8ebfc"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cloud">
    <path d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path class="ko" d="M27.37 22.5 Q26.89 21.57 25.95 22.05 L18.26 26.03 Q17.54 26.4 18.26 26.77 L25.95 30.75 Q26.89 31.23 27.37 30.3 L27.37 30.3 Q27.85 29.37 26.92 28.88 L22.83 26.77 Q22.12 26.4 22.83 26.03 L26.92 23.92 Q27.85 23.43 27.37 22.5 Z"/>
    <path class="ko" d="M25.36 22.5 A2.02 2.02 0 1 0 29.39 22.5 A2.02 2.02 0 1 0 25.36 22.5 Z"/>
    <path class="ko" d="M17.82 26.4 A2.02 2.02 0 1 0 21.85 26.4 A2.02 2.02 0 1 0 17.82 26.4 Z"/>
    <path class="ko" d="M25.36 30.3 A2.02 2.02 0 1 0 29.39 30.3 A2.02 2.02 0 1 0 25.36 30.3 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="cloud">
    <path class="s" d="M12 39 A8 8 0 0 1 10.59 23.13 A12.2 12.2 0 1 1 34.69 21.01 A9 9 0 1 1 35 39 Z"/>
    <g data-part="mark">
    <path d="M27.37 22.5 L19.83 26.4 L27.37 30.3"/>
    <circle class="s lt" cx="27.37" cy="22.5" r="1.81"/>
    <circle class="s lt" cx="19.83" cy="26.4" r="1.81"/>
    <circle class="s lt" cx="27.37" cy="30.3" r="1.81"/>
    </g>
    </g>`,
  pen: { 0: [56, 7.4] },
  parts: { cloud: null, mark: "cloud" },
  motion: [
    { verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
