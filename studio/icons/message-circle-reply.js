// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-reply", label: "Message circle reply", group: "Round messages", story: "Bubble pops, arrow darts", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M30.97 23 Q30.97 21.25 29.22 21.25 L19.46 21.25 Q17.71 21.25 17.71 23 L17.71 23 Q17.71 24.75 19.46 24.75 L29.22 24.75 Q30.97 24.75 30.97 23 Z" fill="#cceff2"/>
    <path d="M23.32 28.95 Q24.56 27.71 23.32 26.48 L20.41 23.57 Q19.84 23 20.41 22.43 L23.32 19.52 Q24.56 18.29 23.32 17.05 L23.32 17.05 Q22.08 15.81 20.85 17.05 L15.46 22.43 Q14.9 23 15.46 23.57 L20.85 28.95 Q22.08 30.19 23.32 28.95 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M30.97 23 Q30.97 21.25 29.22 21.25 L19.46 21.25 Q17.71 21.25 17.71 23 L17.71 23 Q17.71 24.75 19.46 24.75 L29.22 24.75 Q30.97 24.75 30.97 23 Z"/>
    <path class="ko" d="M23.32 28.95 Q24.56 27.71 23.32 26.48 L20.41 23.57 Q19.84 23 20.41 22.43 L23.32 19.52 Q24.56 18.29 23.32 17.05 L23.32 17.05 Q22.08 15.81 20.85 17.05 L15.46 22.43 Q14.9 23 15.46 23.57 L20.85 28.95 Q22.08 30.19 23.32 28.95 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M30.97 23 L17.71 23 M23.32 28.95 L17.37 23 L23.32 17.05"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { part: "mark", verb: "slide", by: [-5, 0], hold: 70, sfx: "glide", delay: 150 },
  ],
};
