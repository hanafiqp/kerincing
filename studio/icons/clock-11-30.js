// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-11-30", label: "Clock 11 30", group: "Half hours", story: "Hands swing to half past 11", color: "#16B8C4",
  body: "metal", size: 0.9500000000000001,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#16B8C4"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L21.83 15.89" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 24 Q21.95 24 21.95 25.9 L21.95 35.5 Q21.95 37.4 23.85 37.4 L24.15 37.4 Q26.05 37.4 26.05 35.5 L26.05 25.9 Q26.05 24 24.15 24 Z"/>
    <path class="ko" d="M24.15 23.96 Q25.98 23.47 25.49 21.63 L24.3 17.19 Q23.81 15.36 21.97 15.85 L21.68 15.93 Q19.84 16.42 20.34 18.25 L21.53 22.7 Q22.02 24.53 23.85 24.04 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L21.83 15.89"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 45, steps: 3 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 831 },
  ],
};
