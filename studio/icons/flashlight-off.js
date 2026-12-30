// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "flashlight-off", label: "Flashlight off", group: "Basic tools", story: "Switch clicks, line strikes it out", color: "#2F6FE0", accent: "#FF5263",
  body: "metal", size: 0.6,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="beam" opacity="0">
    <path d="M41.5 17 L47.5 11 V37 L41.5 31 Z" fill="#FFD43B" opacity=".5"/>
    </g>
    <g data-part="rays" opacity="0" fill="none" stroke="#FFD43B" stroke-width="2.2" stroke-linecap="round">
    <path d="M43.5 13.5 L46 11"/>
    <path d="M44 24 H47"/>
    <path d="M43.5 34.5 L46 37"/>
    </g>
    <rect data-part="switch" x="12.5" y="14" width="7.5" height="7" rx="2" fill="#1E4FB0"/>
    <path class="sh" d="M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z" fill="#1E4FB0" transform="translate(0 1.6)"/>
    <path d="M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z" fill="#2F6FE0"/>
    <rect class="dt" x="37.5" y="14" width="4" height="20" rx="1.8" fill="#D3E2FF"/>
    <rect data-part="lensGlow" x="37.5" y="14" width="4" height="20" rx="1.8" fill="#FFD43B" opacity="0"/>
    <rect class="dt" x="7.5" y="22.5" width="13" height="3" rx="1.5" fill="#1E4FB0"/>
    <rect class="dt" x="29" y="17" width="1.6" height="14" rx=".8" fill="#D3E2FF" opacity=".5"/>
    <rect class="hl" x="8" y="20.4" width="14" height="1.4" rx=".7" fill="#fff" opacity=".35"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z" fill="#FF5263"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="beam" opacity="0">
    <path d="M43.5 16 L47.5 12 V36 L43.5 32 Z"/>
    </g>
    <g data-part="rays" opacity="0">
    <path d="M44.28 14.28 L46.78 11.78 A1.1 1.1 0 0 0 45.22 10.22 L42.72 12.72 A1.1 1.1 0 0 0 44.28 14.28 Z"/>
    <path d="M44 25.1 L47 25.1 A1.1 1.1 0 0 0 47 22.9 L44 22.9 A1.1 1.1 0 0 0 44 25.1 Z"/>
    <path d="M42.72 35.28 L45.22 37.78 A1.1 1.1 0 0 0 46.78 36.22 L44.28 33.72 A1.1 1.1 0 0 0 42.72 35.28 Z"/>
    </g>
    <rect data-part="switch" x="12.5" y="14" width="7.5" height="7" rx="2"/>
    <path class="gap" d="M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z"/>
    <path d="M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z"/>
    <rect class="ko dt" x="8" y="23" width="12" height="2.2" rx="1.1"/>
    <rect class="ko" x="37" y="16.5" width="2.5" height="15" rx="1.25"/>
    <rect data-part="lensGlow" x="37" y="16.5" width="2.5" height="15" rx="1.25" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    <path d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="beam" opacity="0">
    <path d="M44 16 L47.5 12.5 M44 32 L47.5 35.5"/>
    </g>
    <g data-part="rays" opacity="0">
    <path d="M44.5 24 H47.5"/>
    </g>
    <rect data-part="switch" class="s" x="12.5" y="14" width="7.5" height="7" rx="2"/>
    <path class="s" d="M7 19 H24 L31 14 H39.5 A2 2 0 0 1 41.5 16 V32 A2 2 0 0 1 39.5 34 H31 L24 29 H7 A3 3 0 0 1 4 26 V22 A3 3 0 0 1 7 19 Z"/>
    <path class="dt" d="M9 24 H19"/>
    <path d="M37.5 17.5 V30.5"/>
    <rect data-part="lensGlow" class="lit" x="38.5" y="16" width="3" height="16" rx="1.5" opacity="0"/>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M5.33 7.58 A2.3 2.3 0 0 1 8.67 4.42 L42.67 40.42 A2.3 2.3 0 0 1 39.33 43.58 Z"/>
    </g>`,
  pen: { 3: [38.6, 7.2], 7: "M6.45 5.42 L41.55 42.58" },
  parts: { base: null, beam: "base", rays: "base", lensGlow: "base", switch: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "touch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150 },
  ],
};
