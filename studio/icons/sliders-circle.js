// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sliders-circle", label: "Sliders circle", group: "Signs on a circle", story: "Button swells, knobs slide", color: "#16B8C4",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#148d9e" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M16.37 20.09 Q16.37 21.07 17.35 21.07 L30.65 21.07 Q31.63 21.07 31.63 20.09 L31.63 20.09 Q31.63 19.11 30.65 19.11 L17.35 19.11 Q16.37 19.11 16.37 20.09 Z" fill="#cceff2"/>
    <path d="M16.37 27.91 Q16.37 28.89 17.35 28.89 L30.65 28.89 Q31.63 28.89 31.63 27.91 L31.63 27.91 Q31.63 26.93 30.65 26.93 L17.35 26.93 Q16.37 26.93 16.37 27.91 Z" fill="#cceff2"/>
    <path d="M23.91 20.09 A3.07 3.07 0 1 0 30.04 20.09 A3.07 3.07 0 1 0 23.91 20.09 Z" fill="#cceff2"/>
    <path d="M17.96 27.91 A3.07 3.07 0 1 0 24.09 27.91 A3.07 3.07 0 1 0 17.96 27.91 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.37 20.09 Q16.37 21.07 17.35 21.07 L30.65 21.07 Q31.63 21.07 31.63 20.09 L31.63 20.09 Q31.63 19.11 30.65 19.11 L17.35 19.11 Q16.37 19.11 16.37 20.09 Z"/>
    <path class="ko" d="M16.37 27.91 Q16.37 28.89 17.35 28.89 L30.65 28.89 Q31.63 28.89 31.63 27.91 L31.63 27.91 Q31.63 26.93 30.65 26.93 L17.35 26.93 Q16.37 26.93 16.37 27.91 Z"/>
    <path class="ko" d="M23.91 20.09 A3.07 3.07 0 1 0 30.04 20.09 A3.07 3.07 0 1 0 23.91 20.09 Z"/>
    <path class="ko" d="M17.96 27.91 A3.07 3.07 0 1 0 24.09 27.91 A3.07 3.07 0 1 0 17.96 27.91 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.37 20.09 L31.63 20.09 M16.37 27.91 L31.63 27.91"/>
    <circle class="s lt" cx="26.98" cy="20.09" r="2.76"/>
    <circle class="s lt" cx="21.02" cy="27.91" r="2.76"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [3, 0], hold: 70, sfx: "tune", delay: 150 },
  ],
};
