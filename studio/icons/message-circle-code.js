// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-circle-code", label: "Message circle code", group: "Round messages", story: "Bubble pops, brackets type", color: "#16B8C4",
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#148d9e" transform="translate(0 1.7)"/>
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z" fill="#16B8C4"/>
    <g data-part="mark">
    <path d="M18.87 15.87 A1.75 1.75 0 0 1 21.38 18.3 L15.67 24.22 A1.75 1.75 0 0 1 13.15 21.78 Z" fill="#cceff2"/>
    <path d="M13.15 24.22 A1.75 1.75 0 0 1 15.67 21.78 L21.38 27.7 A1.75 1.75 0 0 1 18.87 30.13 Z" fill="#cceff2"/>
    <path d="M26.62 18.3 A1.75 1.75 0 0 1 29.13 15.87 L34.85 21.78 A1.75 1.75 0 0 1 32.33 24.22 Z" fill="#cceff2"/>
    <path d="M32.33 21.78 A1.75 1.75 0 0 1 34.85 24.22 L29.13 30.13 A1.75 1.75 0 0 1 26.62 27.7 Z" fill="#cceff2"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.87 15.87 A1.75 1.75 0 0 1 21.38 18.3 L15.67 24.22 A1.75 1.75 0 0 1 13.15 21.78 Z"/>
    <path class="ko" d="M13.15 24.22 A1.75 1.75 0 0 1 15.67 21.78 L21.38 27.7 A1.75 1.75 0 0 1 18.87 30.13 Z"/>
    <path class="ko" d="M26.62 18.3 A1.75 1.75 0 0 1 29.13 15.87 L34.85 21.78 A1.75 1.75 0 0 1 32.33 24.22 Z"/>
    <path class="ko" d="M32.33 21.78 A1.75 1.75 0 0 1 34.85 24.22 L29.13 30.13 A1.75 1.75 0 0 1 26.62 27.7 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M24 4 A19 19 0 1 1 15.4 39.9 L7.6 42.8 A1.8 1.8 0 0 1 5.3 40.5 L8.2 32.7 A19 19 0 0 1 24 4 Z"/>
    <g data-part="mark">
    <path d="M20.12 17.08 L14.41 23 L20.12 28.92 M27.88 17.08 L33.59 23 L27.88 28.92"/>
    </g>
    </g>`,
  pen: { 0: [14.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
