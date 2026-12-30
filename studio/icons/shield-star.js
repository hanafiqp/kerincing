// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-star", label: "Shield star", group: "Money actions", story: "Shield takes a hit, star twirls", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M24 7.29 L28.68 16.76 L39.13 18.28 L31.57 25.66 L33.35 36.07 L24 31.16 L14.65 36.07 L16.43 25.66 L8.87 18.28 L19.32 16.76 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M24 7.29 L28.68 16.76 L39.13 18.28 L31.57 25.66 L33.35 36.07 L24 31.16 L14.65 36.07 L16.43 25.66 L8.87 18.28 L19.32 16.76 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M24 7.29 L28.68 16.76 L39.13 18.28 L31.57 25.66 L33.35 36.07 L24 31.16 L14.65 36.07 L16.43 25.66 L8.87 18.28 L19.32 16.76 Z"/>
    </g>
    </g>`,
  pen: { 0: [8, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "spin", part: "mark", pivot: [24, 23.200000000000003], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
