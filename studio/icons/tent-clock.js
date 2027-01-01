// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "tent-clock", label: "Tent clock", group: "Stock & transport actions", story: "Canvas flaps, hands tick", color: "#3AA857", accent: "#B98CFF",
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
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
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
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 1: [9.8, 7.4] },
  parts: { base: null, glow: "base", flapL: "base", flapR: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "wind", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
