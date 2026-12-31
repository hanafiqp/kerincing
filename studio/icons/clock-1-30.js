// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-1-30", label: "Clock 1 30", group: "Half hours", story: "Hands swing to half past 1", color: "#FFA51F",
  body: "metal", size: 0.45,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c17f23" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FFA51F"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L29.94 18.06" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 24 Q21.95 24 21.95 25.9 L21.95 35.5 Q21.95 37.4 23.85 37.4 L24.15 37.4 Q26.05 37.4 26.05 35.5 L26.05 25.9 Q26.05 24 24.15 24 Z"/>
    <path class="ko" d="M24.11 24.11 Q25.45 25.45 26.79 24.11 L30.05 20.85 Q31.39 19.51 30.05 18.17 L29.83 17.95 Q28.49 16.61 27.15 17.95 L23.89 21.21 Q22.55 22.55 23.89 23.89 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L29.94 18.06"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 45, steps: 2 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 466 },
  ],
};
