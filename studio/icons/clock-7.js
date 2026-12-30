// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-7", label: "Clock 7", group: "Clock times", story: "Hands jump to 7 o'clock", color: "#16B8A6",
  body: "metal", size: 0.8200000000000001,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#148d87" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#16B8A6"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L20 30.93" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 12.4 Q21.95 12.4 21.95 14.3 L21.95 22.65 Q21.95 23.45 21.55 24.14 L19.17 28.26 Q18.22 29.9 19.87 30.85 L20.13 31 Q21.78 31.95 22.73 30.31 L25.65 25.24 Q26.05 24.55 26.05 23.75 L26.05 14.3 Q26.05 12.4 24.15 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L20 30.93"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 30, steps: 4 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 784, delay: 120 },
  ],
};
