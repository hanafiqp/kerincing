// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terminal-clock", label: "Terminal clock", group: "Device states", story: "Cursor blinks, hands tick", color: "#12B886", accent: "#B98CFF",
  body: "ui", size: 0.9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <path class="sh" d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z" fill="#0B8C65" transform="translate(0 1.6)"/>
    <path d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z" fill="#12B886"/>
    <path data-part="prompt" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z" fill="#FFF8E8"/>
    <path data-part="cursor" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z" fill="#FFF8E8"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#8d6dc9" transform="translate(0 1.1)"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z" fill="#B98CFF"/>
    <g data-part="hands">
    <path d="M36.7 34.6 A1.1 1.1 0 0 1 34.5 34.6 L34.5 29.92 A1.1 1.1 0 0 1 36.7 29.92 Z" fill="#fff"/>
    <path d="M35.09 35.57 A1.1 1.1 0 0 1 36.11 33.63 L39.53 35.43 A1.1 1.1 0 0 1 38.51 37.37 Z" fill="#fff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="ko" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="ko" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <path d="M26.6 34.6 A9 9 0 1 0 44.6 34.6 A9 9 0 1 0 26.6 34.6 Z"/>
    <g data-part="hands">
    <path class="ko" d="M36.9 34.6 A1.3 1.3 0 0 1 34.3 34.6 L34.3 29.92 A1.3 1.3 0 0 1 36.9 29.92 Z"/>
    <path class="ko" d="M34.99 35.75 A1.3 1.3 0 0 1 36.21 33.45 L39.63 35.25 A1.3 1.3 0 0 1 38.41 37.55 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="s lt" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="s lt" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="9"/>
    <g data-part="hands">
    <path d="M35.6 29.92 V34.6 L39.02 36.4"/>
    </g>
    </g>`,
  pen: { 0: [37.4, 7.4], 1: "M11.44 14.44 L19.5 22.5 L11.44 30.56", 2: "M36 31.5 L24 31.5" },
  parts: { base: null, prompt: "base", cursor: "base", mark: null, hands: "mark" },
  motion: [
    { verb: "press", depth: 1.6, sfx: "typing", part: "base" },
    { verb: "spin", part: "hands", pivot: [35.6, 34.6], style: "tick", step: 90, steps: 4, delay: 50 },
  ],
};
