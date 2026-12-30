// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "trash-circle", label: "Trash circle", group: "Basic circles", story: "Button swells, lid rattles", color: "#FF5263",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c14256" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF5263"/>
    <g data-part="mark">
    <path d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z" fill="#ffd9dd"/>
    <path d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z" fill="#ffd9dd"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z"/>
    <path class="ko" d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M16.92 20.64 Q16.86 20.01 17.49 20.01 L30.51 20.01 Q31.14 20.01 31.08 20.64 L30.09 30.93 Q29.88 33.24 27.57 33.24 L20.43 33.24 Q18.12 33.24 17.91 30.93 Z"/>
    <path class="s lt" d="M16.86 15.18 H31.14 A1.68 1.68 0 0 1 32.82 16.86 V17.49 A1.68 1.68 0 0 1 31.14 19.17 H16.86 A1.68 1.68 0 0 1 15.18 17.49 V16.86 A1.68 1.68 0 0 1 16.86 15.18 Z"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 8, cycles: 3, tone: "none", style: "rattle", sfx: "crunch", delay: 150 },
  ],
};
