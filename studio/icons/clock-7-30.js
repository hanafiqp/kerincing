// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-7-30", label: "Clock 7 30", group: "Half hours", story: "Hands swing to half past 7", color: "#3F9BFF",
  body: "metal", size: 0.75,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#3378c9" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#3F9BFF"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L18.06 29.94" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 24 Q21.95 24 21.95 25.9 L21.95 35.5 Q21.95 37.4 23.85 37.4 L24.15 37.4 Q26.05 37.4 26.05 35.5 L26.05 25.9 Q26.05 24 24.15 24 Z"/>
    <path class="ko" d="M23.89 23.89 Q22.55 22.55 21.21 23.89 L17.95 27.15 Q16.61 28.49 17.95 29.83 L18.17 30.05 Q19.51 31.39 20.85 30.05 L24.11 26.79 Q25.45 25.45 24.11 24.11 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L18.06 29.94"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 45, steps: 2 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 659 },
  ],
};
