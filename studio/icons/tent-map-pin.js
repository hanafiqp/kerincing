// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tent-map-pin", label: "Tent map pin", group: "Stock & transport actions", story: "Canvas flaps, pin lands", color: "#3AA857", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path class="s lt" d="M35.6 39.4 C34 37.4 31.9 35.5 31.9 33.4 A3.7 3.7 0 0 1 39.3 33.4 C39.3 35.5 37.2 37.4 35.6 39.4 Z"/>
    <path class="s" d="M34.25 33.4 A1.35 1.35 0 1 0 36.95 33.4 A1.35 1.35 0 1 0 34.25 33.4 Z"/>
    </g>`,
  pen: { 1: [10.4, 7.4] },
  parts: { base: null, glow: "base", flapL: "base", flapR: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "wind", part: "base" },
    { part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150 },
  ],
};
