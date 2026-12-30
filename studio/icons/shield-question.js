// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-question", label: "Shield question", group: "Money actions", story: "Shield takes a hit, question tilts", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M23.26 23.06 A1.75 1.75 0 0 1 26.51 24.36 L25.62 26.58 A1.75 1.75 0 0 1 22.38 25.28 Z" fill="#dfe6ff"/>
    <path d="M16.81 17.11 A7.3 7.3 0 1 1 26.5 25.24 L25.3 21.95 A3.8 3.8 0 1 0 20.26 17.72 Z" fill="#dfe6ff"/>
    <path d="M21.97 32.15 A2.03 2.03 0 1 0 26.03 32.15 A2.03 2.03 0 1 0 21.97 32.15 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M23.26 23.06 A1.75 1.75 0 0 1 26.51 24.36 L25.62 26.58 A1.75 1.75 0 0 1 22.38 25.28 Z"/>
    <path class="ko" d="M16.81 17.11 A7.3 7.3 0 1 1 26.5 25.24 L25.3 21.95 A3.8 3.8 0 1 0 20.26 17.72 Z"/>
    <path class="ko" d="M21.97 32.15 A2.03 2.03 0 1 0 26.03 32.15 A2.03 2.03 0 1 0 21.97 32.15 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path d="M18.53 17.42 A5.55 5.55 0 1 1 25.9 23.6 L24 25.93"/>
    <circle class="dot" cx="24" cy="32.15" r="1.4"/>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "ring", part: "mark", pivot: [24, 31.480000000000004], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150 },
  ],
};
