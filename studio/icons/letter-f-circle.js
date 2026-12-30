// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "letter-f-circle", label: "Letter f circle", group: "Letters", story: "Button swells, letter chimes", color: "#FFAE1F",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c18623" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FFAE1F"/>
    <g data-part="mark">
    <path d="M29.04 16.02 Q29.04 14.34 27.36 14.34 L18.5 14.34 Q17.7 14.34 17.7 15.14 L17.7 30.3 Q17.7 31.98 19.38 31.98 L19.38 31.98 Q21.06 31.98 21.06 30.3 L21.06 18.5 Q21.06 17.7 21.86 17.7 L27.36 17.7 Q29.04 17.7 29.04 16.02 Z" fill="#ffedce"/>
    <path d="M19.38 23.79 Q19.38 25.47 21.06 25.47 L25.68 25.47 Q27.36 25.47 27.36 23.79 L27.36 23.79 Q27.36 22.11 25.68 22.11 L21.06 22.11 Q19.38 22.11 19.38 23.79 Z" fill="#ffedce"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.04 16.02 Q29.04 14.34 27.36 14.34 L18.5 14.34 Q17.7 14.34 17.7 15.14 L17.7 30.3 Q17.7 31.98 19.38 31.98 L19.38 31.98 Q21.06 31.98 21.06 30.3 L21.06 18.5 Q21.06 17.7 21.86 17.7 L27.36 17.7 Q29.04 17.7 29.04 16.02 Z"/>
    <path class="ko" d="M19.38 23.79 Q19.38 25.47 21.06 25.47 L25.68 25.47 Q27.36 25.47 27.36 23.79 L27.36 23.79 Q27.36 22.11 25.68 22.11 L21.06 22.11 Q19.38 22.11 19.38 23.79 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M29.04 16.02 L19.38 16.02 L19.38 31.98 M19.38 23.79 L27.36 23.79"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 11, cycles: 1, tone: "bell", pitch: 554, delay: 150 },
  ],
};
