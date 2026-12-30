// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "terminal-x", label: "Terminal x", group: "Device actions", story: "Cursor blinks, x shakes no", color: "#12B886", accent: "#FF5263",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <path d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="ko" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="ko" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <path class="s" d="M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z"/>
    <path data-part="prompt" class="s lt" d="M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z"/>
    <path data-part="cursor" class="s lt" d="M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [37.4, 7.4], 1: "M11.44 14.44 L19.5 22.5 L11.44 30.56", 2: "M36 31.5 L24 31.5" },
  parts: { base: null, prompt: "base", cursor: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.6, sfx: "typing", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
