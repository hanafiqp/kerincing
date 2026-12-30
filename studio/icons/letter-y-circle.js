// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-y-circle", label: "Letter y circle", group: "Letters", story: "Button swells, letter chimes", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.91 16.02 Q16.55 17.01 17.54 18.37 L23.53 26.63 Q24 27.28 24.47 26.63 L30.46 18.37 Q31.45 17.01 30.09 16.02 L30.09 16.02 Q28.73 15.03 27.74 16.39 L24.47 20.91 Q24 21.56 23.53 20.91 L20.26 16.39 Q19.27 15.03 17.91 16.02 Z" fill="#dbe2ff"/>
    <path d="M24 24 Q22.32 24 22.32 25.68 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 25.68 Q25.68 24 24 24 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.91 16.02 Q16.55 17.01 17.54 18.37 L23.53 26.63 Q24 27.28 24.47 26.63 L30.46 18.37 Q31.45 17.01 30.09 16.02 L30.09 16.02 Q28.73 15.03 27.74 16.39 L24.47 20.91 Q24 21.56 23.53 20.91 L20.26 16.39 Q19.27 15.03 17.91 16.02 Z"/>
    <path class="ko" d="M24 24 Q22.32 24 22.32 25.68 L22.32 30.3 Q22.32 31.98 24 31.98 L24 31.98 Q25.68 31.98 25.68 30.3 L25.68 25.68 Q25.68 24 24 24 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M17.91 16.02 L24 24.42 L30.09 16.02 M24 24 L24 31.98"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 2033, delay: 150 },
  ],
};
