// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-4-30", label: "Clock 4 30", group: "Half hours", story: "Hands swing to half past 4", color: "#FF6FA5",
  body: "metal", size: 0.6000000000000001,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c15787" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FF6FA5"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L29.94 29.94" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 24 Q21.95 24 21.95 25.9 L21.95 35.5 Q21.95 37.4 23.85 37.4 L24.15 37.4 Q26.05 37.4 26.05 35.5 L26.05 25.9 Q26.05 24 24.15 24 Z"/>
    <path class="ko" d="M23.89 24.11 Q22.55 25.45 23.89 26.79 L27.15 30.05 Q28.49 31.39 29.83 30.05 L30.05 29.83 Q31.39 28.49 30.05 27.15 L26.79 23.89 Q25.45 22.55 24.11 23.89 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 24 L24 37.4 M24 24 L29.94 29.94"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 45, steps: 2 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 554 },
  ],
};
