// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "heart-share", label: "Heart share", group: "Goals & flags", story: "Heart beats, share spreads", color: "#FF4D7D", accent: "#3F9BFF",
  body: "creature", size: 0.6,
  glass: { front: ["mark"], back: ["heart"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="heart">
    <path class="sh" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#c13e69" transform="translate(0 1.6)"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z" fill="#FF4D7D"/>
    </g>
    <g data-part="mark">
    <path class="sh" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#3378c9" transform="translate(0 1.1)"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z" fill="#3F9BFF"/>
    <path d="M38.7 31.4 Q38.3 30.63 37.53 31.03 L31.72 34.03 Q31.01 34.4 31.72 34.77 L37.53 37.77 Q38.3 38.17 38.7 37.4 L38.7 37.4 Q39.1 36.63 38.33 36.23 L35.5 34.77 Q34.79 34.4 35.5 34.03 L38.33 32.57 Q39.1 32.17 38.7 31.4 Z" fill="#fff"/>
    <path d="M37.15 31.4 A1.55 1.55 0 1 0 40.25 31.4 A1.55 1.55 0 1 0 37.15 31.4 Z" fill="#fff"/>
    <path d="M31.35 34.4 A1.55 1.55 0 1 0 34.45 34.4 A1.55 1.55 0 1 0 31.35 34.4 Z" fill="#fff"/>
    <path d="M37.15 37.4 A1.55 1.55 0 1 0 40.25 37.4 A1.55 1.55 0 1 0 37.15 37.4 Z" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="heart">
    <path class="gap" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    <path d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <path class="gap" d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path d="M27.1 34.4 A8.7 8.7 0 1 0 44.5 34.4 A8.7 8.7 0 1 0 27.1 34.4 Z"/>
    <path class="ko" d="M38.7 31.4 Q38.3 30.63 37.53 31.03 L31.72 34.03 Q31.01 34.4 31.72 34.77 L37.53 37.77 Q38.3 38.17 38.7 37.4 L38.7 37.4 Q39.1 36.63 38.33 36.23 L35.5 34.77 Q34.79 34.4 35.5 34.03 L38.33 32.57 Q39.1 32.17 38.7 31.4 Z"/>
    <path class="ko" d="M37.15 31.4 A1.55 1.55 0 1 0 40.25 31.4 A1.55 1.55 0 1 0 37.15 31.4 Z"/>
    <path class="ko" d="M31.35 34.4 A1.55 1.55 0 1 0 34.45 34.4 A1.55 1.55 0 1 0 31.35 34.4 Z"/>
    <path class="ko" d="M37.15 37.4 A1.55 1.55 0 1 0 40.25 37.4 A1.55 1.55 0 1 0 37.15 37.4 Z"/>
    </g>`,
  line: `
    <g data-part="heart">
    <path class="s" d="M24 42.32 C14.75 35.79 4.96 28.18 4.96 19.47 C4.96 8.05 19.1 5.87 24 16.21 C28.9 5.87 43.04 8.05 43.04 19.47 C43.04 28.18 33.25 35.79 24 42.32 Z"/>
    </g>
    <g data-part="mark">
    <circle class="s ac" cx="35.8" cy="34.4" r="8.7"/>
    <path d="M38.7 31.4 L32.9 34.4 L38.7 37.4"/>
    <circle class="s lt" cx="38.7" cy="31.4" r="1.4"/>
    <circle class="s lt" cx="32.9" cy="34.4" r="1.4"/>
    <circle class="s lt" cx="38.7" cy="37.4" r="1.4"/>
    </g>`,
  pen: { 0: [78.8, 7.4] },
  parts: { heart: null, mark: null },
  motion: [
    { verb: "pop", part: "heart", scale: 1.12, tone: "beat", beats: 2, gap: 190 },
    { part: "mark", verb: "pop", scale: 1.3, sfx: "spread", delay: 150 },
  ],
};
