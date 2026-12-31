// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "wine-circle", label: "Wine circle", group: "Things on a circle", story: "Button swells, glass clinks", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M24 24.74 Q23.02 24.74 23.02 25.72 L23.02 30.46 Q23.02 31.44 24 31.44 L24 31.44 Q24.98 31.44 24.98 30.46 L24.98 25.72 Q24.98 24.74 24 24.74 Z" fill="#ffd9dd"/>
    <path d="M20.28 31.81 Q20.28 32.79 21.26 32.79 L26.74 32.79 Q27.72 32.79 27.72 31.81 L27.72 31.81 Q27.72 30.83 26.74 30.83 L21.26 30.83 Q20.28 30.83 20.28 31.81 Z" fill="#ffd9dd"/>
    <path d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 24.74 Q23.02 24.74 23.02 25.72 L23.02 30.46 Q23.02 31.44 24 31.44 L24 31.44 Q24.98 31.44 24.98 30.46 L24.98 25.72 Q24.98 24.74 24 24.74 Z"/>
    <path class="ko" d="M20.28 31.81 Q20.28 32.79 21.26 32.79 L26.74 32.79 Q27.72 32.79 27.72 31.81 L27.72 31.81 Q27.72 30.83 26.74 30.83 L21.26 30.83 Q20.28 30.83 20.28 31.81 Z"/>
    <path class="ko" d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M18.61 15.44 H29.39 C30.32 22.14 27.91 25.3 24 25.3 C20.09 25.3 17.68 22.14 18.61 15.44 Z"/>
    <path d="M24 24.74 L24 31.44 M20.28 31.81 L27.72 31.81"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 2, tone: "none", sfx: "clink", delay: 150 },
  ],
};
