// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "number-7-circle", label: "Number 7 circle", group: "Basic numbers", story: "Button swells, number chimes", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M18.96 16.23 Q18.96 17.8 20.54 17.8 L26.07 17.8 Q26.87 17.8 26.55 18.54 L21.7 29.91 Q21.08 31.36 22.53 31.98 L22.53 31.98 Q23.98 32.6 24.6 31.15 L31.32 15.39 Q31.63 14.66 30.83 14.66 L20.54 14.66 Q18.96 14.66 18.96 16.23 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.96 16.23 Q18.96 17.8 20.54 17.8 L26.07 17.8 Q26.87 17.8 26.55 18.54 L21.7 29.91 Q21.08 31.36 22.53 31.98 L22.53 31.98 Q23.98 32.6 24.6 31.15 L31.32 15.39 Q31.63 14.66 30.83 14.66 L20.54 14.66 Q18.96 14.66 18.96 16.23 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M18.96 16.23 L29.25 16.23 L22.53 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 1047, delay: 150 },
  ],
};
