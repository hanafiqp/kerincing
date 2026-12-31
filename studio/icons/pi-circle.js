// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "pi-circle", label: "Pi circle", group: "Signs on a circle", story: "Button swells, pi hums", color: "#3F9BFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M16.75 18.05 Q16.75 19.45 18.15 19.45 L29.85 19.45 Q31.25 19.45 31.25 18.05 L31.25 18.05 Q31.25 16.65 29.85 16.65 L18.15 16.65 Q16.75 16.65 16.75 18.05 Z" fill="#d5e9ff"/>
    <path d="M20.65 18.05 Q19.25 17.97 19.17 19.37 L18.59 29.59 Q18.51 30.99 19.91 31.07 L19.91 31.07 Q21.31 31.15 21.39 29.75 L21.97 19.53 Q22.05 18.13 20.65 18.05 Z" fill="#d5e9ff"/>
    <path d="M27.16 18.05 Q25.76 18.05 25.76 19.45 L25.76 28.62 Q25.76 29.42 26.33 29.98 L27.41 31.07 Q28.4 32.06 29.39 31.07 L29.47 30.99 Q30.38 30.08 29.47 29.17 L29.13 28.82 Q28.56 28.26 28.56 27.46 L28.56 19.45 Q28.56 18.05 27.16 18.05 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M16.75 18.05 Q16.75 19.45 18.15 19.45 L29.85 19.45 Q31.25 19.45 31.25 18.05 L31.25 18.05 Q31.25 16.65 29.85 16.65 L18.15 16.65 Q16.75 16.65 16.75 18.05 Z"/>
    <path class="ko" d="M20.65 18.05 Q19.25 17.97 19.17 19.37 L18.59 29.59 Q18.51 30.99 19.91 31.07 L19.91 31.07 Q21.31 31.15 21.39 29.75 L21.97 19.53 Q22.05 18.13 20.65 18.05 Z"/>
    <path class="ko" d="M27.16 18.05 Q25.76 18.05 25.76 19.45 L25.76 28.62 Q25.76 29.42 26.33 29.98 L27.41 31.07 Q28.4 32.06 29.39 31.07 L29.47 30.99 Q30.38 30.08 29.47 29.17 L29.13 28.82 Q28.56 28.26 28.56 27.46 L28.56 19.45 Q28.56 18.05 27.16 18.05 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path d="M16.75 18.05 L31.25 18.05 M20.65 18.05 L19.91 31.07 M27.16 18.05 L27.16 28.84 L29.39 31.07"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 14, cycles: 2, tone: "none", sfx: "greek", delay: 150 },
  ],
};
