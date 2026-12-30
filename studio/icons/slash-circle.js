// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "slash-circle", label: "Slash circle", group: "Basic circles", story: "Button swells, slash cuts", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M18.54 32.4 Q20.01 33.35 20.96 31.89 L29.97 18.02 Q30.93 16.55 29.46 15.6 L29.46 15.6 Q27.99 14.65 27.04 16.11 L18.03 29.98 Q17.07 31.45 18.54 32.4 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.54 32.4 Q20.01 33.35 20.96 31.89 L29.97 18.02 Q30.93 16.55 29.46 15.6 L29.46 15.6 Q27.99 14.65 27.04 16.11 L18.03 29.98 Q17.07 31.45 18.54 32.4 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.54 32.4 L29.46 15.6"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "swipe", delay: 150 },
  ],
};
