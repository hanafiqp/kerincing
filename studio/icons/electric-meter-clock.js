// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "electric-meter-clock", label: "Electric meter clock", group: "Device states", story: "Dial creeps, hands tick", color: "#7C8DB5", accent: "#B98CFF", accent2: "#FF5263",
  body: "plastic", size: 0.6,
  glass: { front: ["mark"], back: ["base"], top: ["hand", "digits"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="box">
    <path class="sh" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z" fill="#606e92" transform="translate(0 1.6)"/>
    <path d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z" fill="#7C8DB5"/>
    </g>
    <g data-part="face0">
    <path class="sh" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z" fill="#fff"/>
    </g>
    <g data-part="hand">
    <path class="sh" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z" fill="#FF5263"/>
    <path class="sh" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z" fill="#FF5263"/>
    </g>
    <g data-part="digits">
    <path d="M14 37 L16 37 M23 37 L25 37 M32 37 L34 37" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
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
    <g data-part="box">
    <path class="gap" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    <path d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    </g>
    <g data-part="face0">
    <path class="gap" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    <path d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    </g>
    <g data-part="hand">
    <path class="gap" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path class="gap" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    <path d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    </g>
    <g data-part="digits">
    <path class="ko" d="M14 38.7 Q14 39.7 15 39.7 L15 39.7 Q16 39.7 16 38.7 L16 35.3 Q16 34.3 15 34.3 L15 34.3 Q14 34.3 14 35.3 Z"/>
    <path class="ko" d="M23 38.7 Q23 39.7 24 39.7 L24 39.7 Q25 39.7 25 38.7 L25 35.3 Q25 34.3 24 34.3 L24 34.3 Q23 34.3 23 35.3 Z"/>
    <path class="ko" d="M32 38.7 Q32 39.7 33 39.7 L33 39.7 Q34 39.7 34 38.7 L34 35.3 Q34 34.3 33 34.3 L33 34.3 Q32 34.3 32 35.3 Z"/>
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
    <g data-part="box">
    <path class="s" d="M12 3 H36 A6 6 0 0 1 42 9 V39 A6 6 0 0 1 36 45 H12 A6 6 0 0 1 6 39 V9 A6 6 0 0 1 12 3 Z"/>
    </g>
    <g data-part="face0">
    <path class="s a2" d="M13 18 A11 11 0 1 0 35 18 A11 11 0 1 0 13 18 Z"/>
    </g>
    <g data-part="hand">
    <path class="s a2" d="M25.17 19.09 A1.6 1.6 0 0 1 22.83 16.91 L27.83 11.51 A1.6 1.6 0 0 1 30.17 13.69 Z"/>
    <path class="s a2" d="M21.4 18 A2.6 2.6 0 1 0 26.6 18 A2.6 2.6 0 1 0 21.4 18 Z"/>
    </g>
    <g data-part="digits">
    <path d="M14 37 L16 37 M23 37 L25 37 M32 37 L34 37"/>
    </g>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [35, 7.4], 2: "M23.93 18.07 L29.07 12.53" },
  parts: { base: null, box: "base", face0: "base", hand: "base", digits: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "hum", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
