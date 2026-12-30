// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "clock-11", label: "Clock 11", group: "Clock times", story: "Hands jump to 11 o'clock", color: "#8B6CFF",
  body: "metal", size: 1.06,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face">
    <path class="sh" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z" fill="#8B6CFF"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L20 17.07" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face">
    <path class="gap" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    <path d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path class="ko" d="M23.85 12.4 Q21.95 12.4 21.95 14.3 L21.95 16.17 Q21.95 16.34 21.86 16.19 L21.86 16.19 Q21.78 16.05 21.63 16.13 L19.87 17.15 Q18.22 18.1 19.17 19.74 L25.65 30.97 Q26.05 31.66 26.05 30.86 L26.05 14.3 Q26.05 12.4 24.15 12.4 Z"/>
    </g>`,
  line: `
    <g data-part="face">
    <path class="s" d="M3.6 24 A20.4 20.4 0 1 0 44.4 24 A20.4 20.4 0 1 0 3.6 24 Z"/>
    </g>
    <g data-part="hands">
    <path d="M24 12.4 L24 24 L20 17.07"/>
    </g>`,
  pen: { 0: [72.2, 7.4] },
  parts: { face: null, hands: null },
  motion: [
    { verb: "spin", part: "hands", pivot: [24, 24], style: "tick", step: 30, steps: 4 },
    { verb: "ring", part: "face", pivot: [24, 24], amp: 3, cycles: 1, tone: "bell", pitch: 987, delay: 120 },
  ],
};
