// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "gift-circle", label: "Gift circle", group: "Things on a circle", story: "Button swells, bow wiggles", color: "#FF6FA5",
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#c15787" transform="translate(0 1.8)"/>
    <path d="M4.4 23.4 A19.6 19.6 0 1 0 43.6 23.4 A19.6 19.6 0 1 0 4.4 23.4 Z" fill="#FF6FA5"/>
    <g data-part="mark">
    <path d="M24 19.54 Q24.71 18.86 24.04 18.15 L21.85 15.85 Q21.18 15.14 20.47 15.82 L20.47 15.82 Q19.76 16.49 20.43 17.2 L22.61 19.5 Q23.29 20.21 24 19.54 Z" fill="#ffdfeb"/>
    <path d="M24 19.54 Q24.71 20.21 25.39 19.5 L27.57 17.2 Q28.24 16.49 27.53 15.82 L27.53 15.82 Q26.82 15.14 26.15 15.85 L23.96 18.15 Q23.29 18.86 24 19.54 Z" fill="#ffdfeb"/>
    <path d="M16.93 19.91 H31.07 A1.12 1.12 0 0 1 32.18 21.02 V23.07 A1.12 1.12 0 0 1 31.07 24.19 H16.93 A1.12 1.12 0 0 1 15.82 23.07 V21.02 A1.12 1.12 0 0 1 16.93 19.91 Z" fill="#ffdfeb"/>
    <path d="M17.12 26.05 Q17.12 25.67 17.49 25.67 L30.51 25.67 Q30.88 25.67 30.88 26.05 L30.88 30.32 Q30.88 32.37 28.84 32.37 L19.16 32.37 Q17.12 32.37 17.12 30.32 Z" fill="#ffdfeb"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M4 24 A20 20 0 1 0 44 24 A20 20 0 1 0 4 24 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 19.54 Q24.71 18.86 24.04 18.15 L21.85 15.85 Q21.18 15.14 20.47 15.82 L20.47 15.82 Q19.76 16.49 20.43 17.2 L22.61 19.5 Q23.29 20.21 24 19.54 Z"/>
    <path class="ko" d="M24 19.54 Q24.71 20.21 25.39 19.5 L27.57 17.2 Q28.24 16.49 27.53 15.82 L27.53 15.82 Q26.82 15.14 26.15 15.85 L23.96 18.15 Q23.29 18.86 24 19.54 Z"/>
    <path class="ko" d="M16.93 19.91 H31.07 A1.12 1.12 0 0 1 32.18 21.02 V23.07 A1.12 1.12 0 0 1 31.07 24.19 H16.93 A1.12 1.12 0 0 1 15.82 23.07 V21.02 A1.12 1.12 0 0 1 16.93 19.91 Z"/>
    <path class="ko" d="M17.12 26.05 Q17.12 25.67 17.49 25.67 L30.51 25.67 Q30.88 25.67 30.88 26.05 L30.88 30.32 Q30.88 32.37 28.84 32.37 L19.16 32.37 Q17.12 32.37 17.12 30.32 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <circle class="s" cx="24" cy="24" r="19.4"/>
    <g data-part="mark">
    <path class="s lt" d="M16.93 19.91 H31.07 A1.12 1.12 0 0 1 32.18 21.02 V23.07 A1.12 1.12 0 0 1 31.07 24.19 H16.93 A1.12 1.12 0 0 1 15.82 23.07 V21.02 A1.12 1.12 0 0 1 16.93 19.91 Z"/>
    <path class="s lt" d="M17.12 26.05 Q17.12 25.67 17.49 25.67 L30.51 25.67 Q30.88 25.67 30.88 26.05 L30.88 30.32 Q30.88 32.37 28.84 32.37 L19.16 32.37 Q17.12 32.37 17.12 30.32 Z"/>
    <path d="M24 19.54 L20.47 15.82 M24 19.54 L27.53 15.82"/>
    </g>
    </g>`,
  pen: { 0: [106.4, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none" },
    { part: "mark", verb: "ring", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "sparkle", delay: 150 },
  ],
};
