// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "no-food", label: "No food", group: "Signs & safety", story: "Finish that outside", color: "#FF5263", accent: "#A3B1CC",
  body: "ui", size: 0.3,
  glass: { front: ["ban"], back: ["cup"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="cup">
    <path class="sh" d="M16 17 H32 L30 36 H18 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M16 17 H32 L30 36 H18 Z" fill="#A3B1CC"/>
    <path class="sh" d="M16 12 H32 A1.6 1.6 0 0 1 33.6 13.6 V15.4 A1.6 1.6 0 0 1 32 17 H16 A1.6 1.6 0 0 1 14.4 15.4 V13.6 A1.6 1.6 0 0 1 16 12 Z" fill="#7d88a3" transform="translate(0 1.6)"/>
    <path d="M16 12 H32 A1.6 1.6 0 0 1 33.6 13.6 V15.4 A1.6 1.6 0 0 1 32 17 H16 A1.6 1.6 0 0 1 14.4 15.4 V13.6 A1.6 1.6 0 0 1 16 12 Z" fill="#A3B1CC"/>
    </g>
    <g data-part="ban">
    <path class="sh" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z" fill="#FF5263"/>
    <path class="sh" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="cup">
    <path class="gap" d="M16 17 H32 L30 36 H18 Z"/>
    <path d="M16 17 H32 L30 36 H18 Z"/>
    <path class="gap" d="M16 12 H32 A1.6 1.6 0 0 1 33.6 13.6 V15.4 A1.6 1.6 0 0 1 32 17 H16 A1.6 1.6 0 0 1 14.4 15.4 V13.6 A1.6 1.6 0 0 1 16 12 Z"/>
    <path d="M16 12 H32 A1.6 1.6 0 0 1 33.6 13.6 V15.4 A1.6 1.6 0 0 1 32 17 H16 A1.6 1.6 0 0 1 14.4 15.4 V13.6 A1.6 1.6 0 0 1 16 12 Z"/>
    </g>
    <g data-part="ban">
    <path class="gap" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path class="gap" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    <path d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    </g>`,
  line: `
    <g data-part="cup">
    <path class="s ac" d="M16 17 H32 L30 36 H18 Z"/>
    <path class="s ac" d="M16 12 H32 A1.6 1.6 0 0 1 33.6 13.6 V15.4 A1.6 1.6 0 0 1 32 17 H16 A1.6 1.6 0 0 1 14.4 15.4 V13.6 A1.6 1.6 0 0 1 16 12 Z"/>
    </g>
    <g data-part="ban">
    <path class="s" d="M3.2 24 A20.8 20.8 0 1 0 44.8 24 A20.8 20.8 0 1 0 3.2 24 Z M24 8.4 A15.6 15.6 0 1 1 24 39.6 A15.6 15.6 0 1 1 24 8.4 Z"/>
    <path class="s" d="M10.85 13.11 L13.11 10.85 A1 1 -45 0 1 14.52 10.85 L37.15 33.48 A1 1 -45 0 1 37.15 34.89 L34.89 37.15 A1 1 -45 0 1 33.48 37.15 L10.85 14.52 A1 1 -45 0 1 10.85 13.11 Z"/>
    </g>`,
  parts: { cup: null, ban: null },
  motion: [
    { verb: "press", part: "ban", depth: 2.4, sfx: "deny" },
  ],
};
