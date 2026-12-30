// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-1", label: "Clock 1", group: "Clock times", story: "Hands jump to 1 o'clock", color: "#FF5263",
  body: "metal", size: 0.46,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#c14256" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#FF5263"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L28 17.07" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 12.4 Q21.95 12.4 21.95 14.3 L21.95 30.86 Q21.95 31.66 22.35 30.97 L28.83 19.74 Q29.78 18.1 28.13 17.15 L26.37 16.13 Q26.22 16.05 26.14 16.19 L26.14 16.19 Q26.05 16.34 26.05 16.17 L26.05 14.3 Q26.05 12.4 24.15 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L28 17.07"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 30, steps: 2 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 554, delay: 120 },
  ],
};
