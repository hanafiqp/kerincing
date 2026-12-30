// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-5", label: "Clock 5", group: "Clock times", story: "Hands jump to 5 o'clock", color: "#8CC63F",
  body: "metal", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6c983b" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8CC63F"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L28 30.93" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 12.4 Q21.95 12.4 21.95 14.3 L21.95 23.75 Q21.95 24.55 22.35 25.24 L25.27 30.31 Q26.22 31.95 27.87 31 L28.13 30.85 Q29.78 29.9 28.83 28.26 L26.45 24.14 Q26.05 23.45 26.05 22.65 L26.05 14.3 Q26.05 12.4 24.15 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L28 30.93"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 30, steps: 2 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 698, delay: 120 },
  ],
};
