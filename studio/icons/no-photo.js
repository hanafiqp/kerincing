// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "no-photo", label: "No photo", group: "Signs & safety", story: "No pictures here", color: "#FF5263", accent: "#A3B1CC",
  body: "ui", size: 0.3,
  glass: { front: ["ban"], back: ["camera"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="camera">
    <path class="sh" d="M11 18 H18 L20 14.6 H28 L30 18 H37 V33 H11 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M11 18 H18 L20 14.6 H28 L30 18 H37 V33 H11 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="ban">
    <path class="sh" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z" fill="#FF5263"/>
    <path class="sh" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="camera">
    <path class="gap" d="M11 18 H18 L20 14.6 H28 L30 18 H37 V33 H11 Z"/>
    <path d="M11 18 H18 L20 14.6 H28 L30 18 H37 V33 H11 Z"/>
    </g>
    <g data-part="ban">
    <path class="gap" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path class="gap" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    <path d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    </g>`,
  line: `
    <g data-part="camera">
    <path class="s ac" d="M11 18 H18 L20 14.6 H28 L30 18 H37 V33 H11 Z"/>
    </g>
    <g data-part="ban">
    <path class="s" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path class="s" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    </g>`,
  parts: { camera: null, ban: null },
  motion: [
    { verb: "press", part: "ban", depth: 2.4, sfx: "deny" },
  ],
};
