// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "sim-card-check", label: "SIM card check", group: "Device states", story: "Card slots in, check lands", color: "#4A90FF", accent: "#2FC274", accent2: "#FFBE2E",
  body: "plastic", size: 0.1,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="all">
    <g data-part="card">
    <path class="sh" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z" fill="#4A90FF"/>
    </g>
    <g data-part="chip">
    <path class="sh" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z" fill="#FFBE2E"/>
    <path d="M24 22.4 L24 36.6 M15.4 29.4 L32.6 29.4" fill="none" stroke="#c1922f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#279562" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#2FC274"/>
    <path d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z" fill="#fff"/>
    <path d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="card">
    <path class="gap" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    <path d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    </g>
    <g data-part="chip">
    <path class="gap" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path class="ko" d="M23.9 22.4 Q22.6 22.4 22.6 23.7 L22.6 35.3 Q22.6 36.6 23.9 36.6 L24.1 36.6 Q25.4 36.6 25.4 35.3 L25.4 23.7 Q25.4 22.4 24.1 22.4 Z"/>
    <path class="ko" d="M15.4 29.5 Q15.4 30.8 16.7 30.8 L31.3 30.8 Q32.6 30.8 32.6 29.5 L32.6 29.3 Q32.6 28 31.3 28 L16.7 28 Q15.4 28 15.4 29.3 Z"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M30.67 35.93 A1.45 1.45 0 0 1 32.73 33.87 L35.33 36.47 A1.45 1.45 0 0 1 33.27 38.53 Z"/>
    <path class="ko" d="M35.37 38.48 A1.45 1.45 0 0 1 33.23 36.52 L38.43 30.82 A1.45 1.45 0 0 1 40.57 32.78 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="all">
    <g data-part="card">
    <path class="s" d="M12 3.6 H28 L39 14 V41 A3.4 3.4 0 0 1 35.6 44.4 H12 A3.4 3.4 0 0 1 8.6 41 V7 A3.4 3.4 0 0 1 12 3.6 Z"/>
    </g>
    <g data-part="chip">
    <path class="s a2" d="M17 21 H31 A3 3 0 0 1 34 24 V35 A3 3 0 0 1 31 38 H17 A3 3 0 0 1 14 35 V24 A3 3 0 0 1 17 21 Z"/>
    <path d="M24 22.4 L24 36.6 M15.4 29.4 L32.6 29.4"/>
    </g>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M31.7 34.9 L34.3 37.5 L39.5 31.8"/>
    </g>`,
  pen: { 0: [21.8, 7.4] },
  parts: { base: null, all: "base", card: "all", chip: "all", mark: null },
  motion: [
    { verb: "slide", by: [0, 2], hold: 50, sfx: "latch", part: "base" },
    { verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150 },
  ],
};
