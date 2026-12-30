// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "message-square-code", label: "Message square code", group: "Basic messages", story: "Bubble swells, brackets type", color: "#16B8A6",
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="bubble">
    <path class="sh" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#148d87" transform="translate(0 1.8)"/>
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z" fill="#16B8A6"/>
    <g data-part="mark">
    <path d="M19.05 12.95 A1.75 1.75 0 0 1 21.57 15.38 L16.12 21.02 A1.75 1.75 0 0 1 13.6 18.58 Z" fill="#ccefeb"/>
    <path d="M13.6 21.02 A1.75 1.75 0 0 1 16.12 18.58 L21.57 24.22 A1.75 1.75 0 0 1 19.05 26.65 Z" fill="#ccefeb"/>
    <path d="M26.43 15.38 A1.75 1.75 0 0 1 28.95 12.95 L34.4 18.58 A1.75 1.75 0 0 1 31.88 21.02 Z" fill="#ccefeb"/>
    <path d="M31.88 18.58 A1.75 1.75 0 0 1 34.4 21.02 L28.95 26.65 A1.75 1.75 0 0 1 26.43 24.22 Z" fill="#ccefeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="bubble">
    <path d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M19.05 12.95 A1.75 1.75 0 0 1 21.57 15.38 L16.12 21.02 A1.75 1.75 0 0 1 13.6 18.58 Z"/>
    <path class="ko" d="M13.6 21.02 A1.75 1.75 0 0 1 16.12 18.58 L21.57 24.22 A1.75 1.75 0 0 1 19.05 26.65 Z"/>
    <path class="ko" d="M26.43 15.38 A1.75 1.75 0 0 1 28.95 12.95 L34.4 18.58 A1.75 1.75 0 0 1 31.88 21.02 Z"/>
    <path class="ko" d="M31.88 18.58 A1.75 1.75 0 0 1 34.4 21.02 L28.95 26.65 A1.75 1.75 0 0 1 26.43 24.22 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="bubble">
    <path class="s" d="M10.6 4.6 H37.4 A6.6 6.6 0 0 1 44 11.2 V28.4 A6.6 6.6 0 0 1 37.4 35 H23.4 L15 42.6 A1.7 1.7 0 0 1 12.2 41.3 V35 H10.6 A6.6 6.6 0 0 1 4 28.4 V11.2 A6.6 6.6 0 0 1 10.6 4.6 Z"/>
    <g data-part="mark">
    <path d="M20.31 14.16 L14.86 19.8 L20.31 25.44 M27.69 14.16 L33.14 19.8 L27.69 25.44"/>
    </g>
    </g>`,
  pen: { 0: [38.6, 7.4] },
  parts: { bubble: null, mark: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
