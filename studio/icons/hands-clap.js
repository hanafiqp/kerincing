// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "hands-clap", label: "Hands clap", group: "Hands", story: "Claps", color: "#FFB067", accent: "#E88A4A",
  body: "creature", size: 0.7,
  glass: { front: ["left"], back: ["right", "air"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="left">
    <path class="sh" d="M10.42 13.69 A3.4 3.4 -20 0 0 4.22 15.95 L9.69 30.98 A8 8 -20 0 0 14.19 35.73 L16.93 43.25 L26.89 39.62 L21.41 24.59 Z" fill="#c18759" transform="translate(0 1.6)"/>
    <path d="M10.42 13.69 A3.4 3.4 -20 0 0 4.22 15.95 L9.69 30.98 A8 8 -20 0 0 14.19 35.73 L16.93 43.25 L26.89 39.62 L21.41 24.59 Z" fill="#FFB067"/>
    </g>
    <g data-part="right">
    <path class="sh" d="M37.58 13.69 A3.4 3.4 20 0 1 43.78 15.95 L38.31 30.98 A8 8 20 0 1 33.81 35.73 L31.07 43.25 L21.11 39.62 L26.59 24.59 Z" fill="#b06b43" transform="translate(0 1.6)"/>
    <path d="M37.58 13.69 A3.4 3.4 20 0 1 43.78 15.95 L38.31 30.98 A8 8 20 0 1 33.81 35.73 L31.07 43.25 L21.11 39.62 L26.59 24.59 Z" fill="#E88A4A"/>
    </g>
    <g data-part="air">
    <path class="sh" d="M22.1 3.6 A1.9 1.9 0 0 1 25.9 3.6 L25.9 8 A1.9 1.9 0 0 1 22.1 8 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M22.1 3.6 A1.9 1.9 0 0 1 25.9 3.6 L25.9 8 A1.9 1.9 0 0 1 22.1 8 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="left">
    <path class="gap" d="M10.42 13.69 A3.4 3.4 -20 0 0 4.22 15.95 L9.69 30.98 A8 8 -20 0 0 14.19 35.73 L16.93 43.25 L26.89 39.62 L21.41 24.59 Z"/>
    <path d="M10.42 13.69 A3.4 3.4 -20 0 0 4.22 15.95 L9.69 30.98 A8 8 -20 0 0 14.19 35.73 L16.93 43.25 L26.89 39.62 L21.41 24.59 Z"/>
    </g>
    <g data-part="right">
    <path class="gap" d="M37.58 13.69 A3.4 3.4 20 0 1 43.78 15.95 L38.31 30.98 A8 8 20 0 1 33.81 35.73 L31.07 43.25 L21.11 39.62 L26.59 24.59 Z"/>
    <path d="M37.58 13.69 A3.4 3.4 20 0 1 43.78 15.95 L38.31 30.98 A8 8 20 0 1 33.81 35.73 L31.07 43.25 L21.11 39.62 L26.59 24.59 Z"/>
    </g>
    <g data-part="air">
    <path class="gap" d="M22.1 3.6 A1.9 1.9 0 0 1 25.9 3.6 L25.9 8 A1.9 1.9 0 0 1 22.1 8 Z"/>
    <path d="M22.1 3.6 A1.9 1.9 0 0 1 25.9 3.6 L25.9 8 A1.9 1.9 0 0 1 22.1 8 Z"/>
    </g>`,
  line: `
    <g data-part="left">
    <path class="s" d="M10.42 13.69 A3.4 3.4 -20 0 0 4.22 15.95 L9.69 30.98 A8 8 -20 0 0 14.19 35.73 L16.93 43.25 L26.89 39.62 L21.41 24.59 Z"/>
    </g>
    <g data-part="right">
    <path class="s ac" d="M37.58 13.69 A3.4 3.4 20 0 1 43.78 15.95 L38.31 30.98 A8 8 20 0 1 33.81 35.73 L31.07 43.25 L21.11 39.62 L26.59 24.59 Z"/>
    </g>
    <g data-part="air">
    <path class="s ac" d="M22.1 3.6 A1.9 1.9 0 0 1 25.9 3.6 L25.9 8 A1.9 1.9 0 0 1 22.1 8 Z"/>
    </g>`,
  pen: { 0: [68, 6.1], 1: [11, 6.1] },
  parts: { left: null, right: null, air: null },
  motion: [
    { verb: "ring", part: "left", pivot: [18, 42], amp: 9, cycles: 3, tone: "none", sfx: "cheer" },
    { verb: "ring", part: "right", pivot: [30, 42], amp: -9, cycles: 3, tone: "none", sfx: "none" },
  ],
};
