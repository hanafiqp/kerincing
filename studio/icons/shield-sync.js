// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-sync", label: "Shield sync", group: "Locks & keys", story: "Shield takes a hit, arrows turn", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M13.78 16.7 A11.8 11.8 0 0 1 35.22 18.95 L32.48 19.84 A8.92 8.92 0 0 0 16.28 18.14 Z" fill="#dfe6ff"/>
    <path d="M34.22 28.5 A11.8 11.8 0 0 1 12.78 26.25 L15.52 25.36 A8.92 8.92 0 0 0 31.72 27.06 Z" fill="#dfe6ff"/>
    <path d="M30.28 20.32 L37.19 17.8 L33.61 26.48 Z" fill="#dfe6ff"/>
    <path d="M17.72 24.88 L10.81 27.4 L14.39 18.72 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.64 16.62 A11.96 11.96 0 0 1 35.37 18.9 L32.33 19.89 A8.76 8.76 0 0 0 16.41 18.22 Z"/>
    <path class="ko" d="M34.36 28.58 A11.96 11.96 0 0 1 12.63 26.3 L15.67 25.31 A8.76 8.76 0 0 0 31.59 26.98 Z"/>
    <path class="ko" d="M30.28 20.32 L37.19 17.8 L33.61 26.48 Z"/>
    <path class="ko" d="M17.72 24.88 L10.81 27.4 L14.39 18.72 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path d="M14.26 19.06 A10.36 10.36 0 0 1 34.33 23.32 M38.75 16.64 L34.33 23.32 L28.81 19.83 M33.74 26.14 A10.36 10.36 0 0 1 13.67 21.88 M9.25 28.56 L13.67 21.88 L19.19 25.38"/>
    </g>
    </g>`,
  pen: { 0: [5.6, 7.4] },
  parts: { shield: null, mark: "shield" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "spin", part: "mark", pivot: [24, 22.6], turns: 1, duration: 760, sfx: "loop", delay: 150 },
  ],
};
