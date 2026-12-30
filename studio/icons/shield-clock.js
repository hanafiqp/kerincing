// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-clock", label: "Shield clock", group: "Money actions", story: "Shield takes a hit, hands tick", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M11.79 22.6 A12.21 12.21 0 1 0 36.21 22.6 A12.21 12.21 0 1 0 11.79 22.6 Z" fill="#dfe6ff"/>
    <g data-part="hands">
    <path d="M25.1 22.6 A1.1 1.1 0 0 1 22.9 22.6 L22.9 16.25 A1.1 1.1 0 0 1 25.1 16.25 Z" fill="#546dc9"/>
    <path d="M23.49 23.57 A1.1 1.1 0 0 1 24.51 21.63 L29.15 24.07 A1.1 1.1 0 0 1 28.13 26.02 Z" fill="#546dc9"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M11.79 22.6 A12.21 12.21 0 1 0 36.21 22.6 A12.21 12.21 0 1 0 11.79 22.6 Z"/>
    <g data-part="hands">
    <path d="M25.5 22.6 A1.5 1.5 0 0 1 22.5 22.6 L22.5 16.25 A1.5 1.5 0 0 1 25.5 16.25 Z"/>
    <path d="M23.3 23.93 A1.5 1.5 0 0 1 24.7 21.27 L29.34 23.71 A1.5 1.5 0 0 1 27.94 26.37 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <circle class="s lt" cx="24" cy="22.6" r="12.21"/>
    <g data-part="hands">
    <path d="M24 16.25 V22.6 L28.64 25.04"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield", hands: "mark" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "spin", part: "hands", pivot: [24, 22.6], style: "tick", step: 90, steps: 4, delay: 150 },
  ],
};
