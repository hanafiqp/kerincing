// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-code", label: "Shield code", group: "Money actions", story: "Shield takes a hit, brackets type", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M18.52 14.95 A1.75 1.75 0 0 1 21.04 17.38 L14.82 23.82 A1.75 1.75 0 0 1 12.31 21.38 Z" fill="#dfe6ff"/>
    <path d="M12.31 23.82 A1.75 1.75 0 0 1 14.82 21.38 L21.04 27.82 A1.75 1.75 0 0 1 18.52 30.25 Z" fill="#dfe6ff"/>
    <path d="M26.96 17.38 A1.75 1.75 0 0 1 29.48 14.95 L35.69 21.38 A1.75 1.75 0 0 1 33.18 23.82 Z" fill="#dfe6ff"/>
    <path d="M33.18 21.38 A1.75 1.75 0 0 1 35.69 23.82 L29.48 30.25 A1.75 1.75 0 0 1 26.96 27.82 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M18.52 14.95 A1.75 1.75 0 0 1 21.04 17.38 L14.82 23.82 A1.75 1.75 0 0 1 12.31 21.38 Z"/>
    <path class="ko" d="M12.31 23.82 A1.75 1.75 0 0 1 14.82 21.38 L21.04 27.82 A1.75 1.75 0 0 1 18.52 30.25 Z"/>
    <path class="ko" d="M26.96 17.38 A1.75 1.75 0 0 1 29.48 14.95 L35.69 21.38 A1.75 1.75 0 0 1 33.18 23.82 Z"/>
    <path class="ko" d="M33.18 21.38 A1.75 1.75 0 0 1 35.69 23.82 L29.48 30.25 A1.75 1.75 0 0 1 26.96 27.82 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path d="M19.78 16.16 L13.57 22.6 L19.78 29.04 M28.22 16.16 L34.43 22.6 L28.22 29.04"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150 },
  ],
};
