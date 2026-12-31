// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "file-circle", label: "File circle", group: "Things on a circle", story: "Button swells, page lifts", color: "#5B7CFF",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#4861c9" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#5B7CFF"/>
    <g data-part="mark">
    <path d="M17.86 17.49 Q17.86 15.44 19.91 15.44 L24.56 15.44 Q25.49 15.44 26.14 16.09 L29.49 19.44 Q30.14 20.09 30.14 21.02 L30.14 30.51 Q30.14 32.56 28.09 32.56 L19.91 32.56 Q17.86 32.56 17.86 30.51 Z M26.6 23.26 Q26.6 22.24 25.59 22.24 L22.41 22.24 Q21.4 22.24 21.4 23.26 L21.4 23.26 Q21.4 24.27 22.41 24.27 L25.59 24.27 Q26.6 24.27 26.6 23.26 Z M26.6 27.72 Q26.6 26.7 25.59 26.7 L22.41 26.7 Q21.4 26.7 21.4 27.72 L21.4 27.72 Q21.4 28.73 22.41 28.73 L25.59 28.73 Q26.6 28.73 26.6 27.72 Z" fill="#dbe2ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M17.86 17.49 Q17.86 15.44 19.91 15.44 L24.56 15.44 Q25.49 15.44 26.14 16.09 L29.49 19.44 Q30.14 20.09 30.14 21.02 L30.14 30.51 Q30.14 32.56 28.09 32.56 L19.91 32.56 Q17.86 32.56 17.86 30.51 Z M26.6 23.26 Q26.6 22.24 25.59 22.24 L22.41 22.24 Q21.4 22.24 21.4 23.26 L21.4 23.26 Q21.4 24.27 22.41 24.27 L25.59 24.27 Q26.6 24.27 26.6 23.26 Z M26.6 27.72 Q26.6 26.7 25.59 26.7 L22.41 26.7 Q21.4 26.7 21.4 27.72 L21.4 27.72 Q21.4 28.73 22.41 28.73 L25.59 28.73 Q26.6 28.73 26.6 27.72 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M17.86 17.49 Q17.86 15.44 19.91 15.44 L24.56 15.44 Q25.49 15.44 26.14 16.09 L29.49 19.44 Q30.14 20.09 30.14 21.02 L30.14 30.51 Q30.14 32.56 28.09 32.56 L19.91 32.56 Q17.86 32.56 17.86 30.51 Z"/>
    <path d="M21.4 23.26 L26.6 23.26 M21.4 27.72 L26.6 27.72"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "slide", by: [0, -3], hold: 70, sfx: "rustle", delay: 150 },
  ],
};
