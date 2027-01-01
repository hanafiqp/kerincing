// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tent-star", label: "Tent star", group: "Stock & transport actions", story: "Canvas flaps, star twirls", color: "#3AA857", accent: "#FFC83D",
  body: "cloth", size: 1.8,
  glass: { front: ["mark"], back: ["base"], filled: true },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="dt" d="M24 7 V3.5" stroke="#23803C" stroke-width="1.8" stroke-linecap="round"/>
    <path class="sh" d="M22.3 7.6 A2 2 0 0 1 25.7 7.6 L43.7 38.4 A2 2 0 0 1 42 41.4 H6 A2 2 0 0 1 4.3 38.4 Z" fill="#23803C" transform="translate(0 1.5)"/>
    <path d="M22.3 7.6 A2 2 0 0 1 25.7 7.6 L43.7 38.4 A2 2 0 0 1 42 41.4 H6 A2 2 0 0 1 4.3 38.4 Z" fill="#3AA857"/>
    <path class="dt" d="M2.5 43.5 H45.5" stroke="#23803C" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="M21 12 L12 27.5" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 17 L34 41.4 H14 Z" fill="#1E4D2B"/>
    <path data-part="glow" d="M24 17 L34 41.4 H14 Z" fill="#FFC85A" opacity="0"/>
    <path data-part="flapL" d="M24 17 V41.4 H14 Z" fill="#5CC377"/>
    <path data-part="flapR" d="M24 17 L34 41.4 H24 Z" fill="#5CC377"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <rect class="dt" x="23.1" y="3" width="1.8" height="4.5" rx=".9"/>
    <path d="M22.3 7.6 A2 2 0 0 1 25.7 7.6 L43.7 38.4 A2 2 0 0 1 42 41.4 H6 A2 2 0 0 1 4.3 38.4 Z"/>
    <rect class="dt" x="2.5" y="42.8" width="43" height="1.6" rx=".8"/>
    <path class="ko" d="M24 17 L34 41.4 H14 Z"/>
    <circle data-part="glow" cx="24" cy="35" r="2.6" opacity="0"/>
    <g data-part="flapL">
    <path class="gap" d="M24 17 V41.4 H14 Z"/>
    <path d="M24 17 V41.4 H14 Z"/>
    </g>
    <g data-part="flapR">
    <path class="gap" d="M24 17 L34 41.4 H24 Z"/>
    <path d="M24 17 L34 41.4 H24 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="dt" d="M24 6.5 V3.5"/>
    <path class="s" d="M22.3 7.6 A2 2 0 0 1 25.7 7.6 L43.7 38.4 A2 2 0 0 1 42 41.4 H6 A2 2 0 0 1 4.3 38.4 Z"/>
    <path class="s lt" d="M24 17 L34 41.4 H14 Z"/>
    <circle data-part="glow" class="lit" cx="24" cy="35" r="2.2" opacity="0"/>
    <path data-part="flapL" class="s" d="M24 17 V41.4 H14 Z"/>
    <path data-part="flapR" class="s" d="M24 17 L34 41.4 H24 Z"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 1: [9.8, 7.4] },
  parts: { base: null, glow: "base", flapL: "base", flapR: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "wind", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
