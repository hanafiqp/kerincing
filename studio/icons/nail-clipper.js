// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "nail-clipper", label: "Nail clipper", group: "Home & furniture", story: "Click, snip", color: "#7C8DB5", accent: "#FF5263",
  body: "metal", size: 0.1,
  glass: { front: ["body"], back: ["lever"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="lever">
    <path class="sh" d="M33.51 5.27 L34.21 5.65 A3.6 3.6 28 0 1 35.7 10.51 L26.87 27.11 A3.6 3.6 28 0 1 22.01 28.6 L21.3 28.23 A3.6 3.6 28 0 1 19.81 23.36 L28.64 6.76 A3.6 3.6 28 0 1 33.51 5.27 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M33.51 5.27 L34.21 5.65 A3.6 3.6 28 0 1 35.7 10.51 L26.87 27.11 A3.6 3.6 28 0 1 22.01 28.6 L21.3 28.23 A3.6 3.6 28 0 1 19.81 23.36 L28.64 6.76 A3.6 3.6 28 0 1 33.51 5.27 Z" fill="#FF5263"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M23.45 10.12 L35.81 16.69 L26.48 32.11 L23.03 45 A2 2 28 0 1 20.32 45.83 L7.96 39.26 A2 2 28 0 1 7.13 36.55 L15.89 26.48 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M23.45 10.12 L35.81 16.69 L26.48 32.11 L23.03 45 A2 2 28 0 1 20.32 45.83 L7.96 39.26 A2 2 28 0 1 7.13 36.55 L15.89 26.48 Z" fill="#7C8DB5"/>
    <circle cx="24.94" cy="22.23" r="2.2" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="lever">
    <path class="gap" d="M33.51 5.27 L34.21 5.65 A3.6 3.6 28 0 1 35.7 10.51 L26.87 27.11 A3.6 3.6 28 0 1 22.01 28.6 L21.3 28.23 A3.6 3.6 28 0 1 19.81 23.36 L28.64 6.76 A3.6 3.6 28 0 1 33.51 5.27 Z"/>
    <path d="M33.51 5.27 L34.21 5.65 A3.6 3.6 28 0 1 35.7 10.51 L26.87 27.11 A3.6 3.6 28 0 1 22.01 28.6 L21.3 28.23 A3.6 3.6 28 0 1 19.81 23.36 L28.64 6.76 A3.6 3.6 28 0 1 33.51 5.27 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M23.45 10.12 L35.81 16.69 L26.48 32.11 L23.03 45 A2 2 28 0 1 20.32 45.83 L7.96 39.26 A2 2 28 0 1 7.13 36.55 L15.89 26.48 Z"/>
    <path d="M23.45 10.12 L35.81 16.69 L26.48 32.11 L23.03 45 A2 2 28 0 1 20.32 45.83 L7.96 39.26 A2 2 28 0 1 7.13 36.55 L15.89 26.48 Z"/>
    <circle class="ko" cx="24.94" cy="22.23" r="2.2"/>
    </g>`,
  line: `
    <g data-part="lever">
    <path class="s ac" d="M33.51 5.27 L34.21 5.65 A3.6 3.6 28 0 1 35.7 10.51 L26.87 27.11 A3.6 3.6 28 0 1 22.01 28.6 L21.3 28.23 A3.6 3.6 28 0 1 19.81 23.36 L28.64 6.76 A3.6 3.6 28 0 1 33.51 5.27 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M23.45 10.12 L35.81 16.69 L26.48 32.11 L23.03 45 A2 2 28 0 1 20.32 45.83 L7.96 39.26 A2 2 28 0 1 7.13 36.55 L15.89 26.48 Z"/>
    <circle class="dot" cx="24.94" cy="22.23" r="1.87"/>
    </g>`,
  pen: { 1: [21.2, 6.9] },
  parts: { lever: null, body: null },
  motion: [
    { verb: "press", part: "lever", depth: 2.4, sfx: "snip" },
  ],
};
