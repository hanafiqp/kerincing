// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "share-square", label: "Share square", group: "Basic squares", story: "Button presses, share spreads", color: "#3F9BFF",
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="face1">
    <path class="sh" d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3378c9" transform="translate(0 1.8)"/>
    <path d="M13 4.6 H35 A8 8 0 0 1 43 12.6 V34.6 A8 8 0 0 1 35 42.6 H13 A8 8 0 0 1 5 34.6 V12.6 A8 8 0 0 1 13 4.6 Z" fill="#3F9BFF"/>
    <g data-part="mark">
    <path d="M29.8 18 Q29.32 17.07 28.38 17.55 L16.63 23.63 Q15.91 24 16.63 24.37 L28.38 30.45 Q29.32 30.93 29.8 30 L29.8 30 Q30.28 29.07 29.35 28.58 L21.2 24.37 Q20.49 24 21.2 23.63 L29.35 19.42 Q30.28 18.93 29.8 18 Z" fill="#d5e9ff"/>
    <path d="M26.7 18 A3.1 3.1 0 1 0 32.9 18 A3.1 3.1 0 1 0 26.7 18 Z" fill="#d5e9ff"/>
    <path d="M15.1 24 A3.1 3.1 0 1 0 21.3 24 A3.1 3.1 0 1 0 15.1 24 Z" fill="#d5e9ff"/>
    <path d="M26.7 30 A3.1 3.1 0 1 0 32.9 30 A3.1 3.1 0 1 0 26.7 30 Z" fill="#d5e9ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="face1">
    <path d="M12.6 4.6 H35.4 A8 8 0 0 1 43.4 12.6 V35.4 A8 8 0 0 1 35.4 43.4 H12.6 A8 8 0 0 1 4.6 35.4 V12.6 A8 8 0 0 1 12.6 4.6 Z"/>
    <g data-part="mark">
    <path class="ko" d="M29.8 18 Q29.32 17.07 28.38 17.55 L16.63 23.63 Q15.91 24 16.63 24.37 L28.38 30.45 Q29.32 30.93 29.8 30 L29.8 30 Q30.28 29.07 29.35 28.58 L21.2 24.37 Q20.49 24 21.2 23.63 L29.35 19.42 Q30.28 18.93 29.8 18 Z"/>
    <path class="ko" d="M26.7 18 A3.1 3.1 0 1 0 32.9 18 A3.1 3.1 0 1 0 26.7 18 Z"/>
    <path class="ko" d="M15.1 24 A3.1 3.1 0 1 0 21.3 24 A3.1 3.1 0 1 0 15.1 24 Z"/>
    <path class="ko" d="M26.7 30 A3.1 3.1 0 1 0 32.9 30 A3.1 3.1 0 1 0 26.7 30 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="face1">
    <path class="s" d="M13 5 H35 A8 8 0 0 1 43 13 V35 A8 8 0 0 1 35 43 H13 A8 8 0 0 1 5 35 V13 A8 8 0 0 1 13 5 Z"/>
    <g data-part="mark">
    <path d="M29.8 18 L18.2 24 L29.8 30"/>
    <circle class="s lt" cx="29.8" cy="18" r="2.79"/>
    <circle class="s lt" cx="18.2" cy="24" r="2.79"/>
    <circle class="s lt" cx="29.8" cy="30" r="2.79"/>
    </g>
    </g>`,
  pen: { 0: [35.6, 7.4] },
  parts: { face1: null, mark: "face1" },
  motion: [
    { verb: "press", part: "face1", depth: 2, sfx: "none" },
    { part: "mark", verb: "pop", scale: 1.2, sfx: "spread", delay: 150 },
  ],
};
