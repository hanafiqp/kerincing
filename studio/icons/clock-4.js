// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-4", label: "Clock 4", group: "Clock times", story: "Hands jump to 4 o'clock", color: "#E0B51F",
  body: "metal", size: 0.64,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#aa8b23" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#E0B51F"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L30.93 28" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 12.4 Q21.95 12.4 21.95 14.3 L21.95 24.38 Q21.95 25.18 22.64 25.58 L28.26 28.83 Q29.9 29.78 30.85 28.13 L31 27.87 Q31.95 26.22 30.31 25.27 L26.74 23.22 Q26.05 22.82 26.05 22.02 L26.05 14.3 Q26.05 12.4 24.15 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L30.93 28"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 30, steps: 1 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 659, delay: 120 },
  ],
};
