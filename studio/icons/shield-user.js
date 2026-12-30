// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "shield-user", label: "Shield user", group: "Access", story: "Shield takes a hit, face nods", color: "#6C8CFF",
  body: "metal", size: 1.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="shield">
    <path class="sh" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#546dc9" transform="translate(0 1.8)"/>
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z" fill="#6C8CFF"/>
    <g data-part="mark">
    <path d="M13.92 33 V31.42 A7.56 7.56 0 0 1 21.48 24.49 H26.52 A7.56 7.56 0 0 1 34.08 31.42 V33 Z" fill="#dfe6ff"/>
    <g data-part="face">
    <path d="M18.8 17.25 A5.2 5.2 0 1 0 29.2 17.25 A5.2 5.2 0 1 0 18.8 17.25 Z" fill="#dfe6ff"/>
    </g>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="shield">
    <path d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="ko" d="M13.92 33 V31.42 A7.56 7.56 0 0 1 21.48 24.49 H26.52 A7.56 7.56 0 0 1 34.08 31.42 V33 Z"/>
    <g data-part="face">
    <path class="ko" d="M18.8 17.25 A5.2 5.2 0 1 0 29.2 17.25 A5.2 5.2 0 1 0 18.8 17.25 Z"/>
    </g>
    </g>
    </g>`,
  line: `
    <g data-part="shield">
    <path class="s" d="M24 4 C29.2 6.2 34 7.6 38.2 8.1 A2.7 2.7 0 0 1 40.6 10.8 V22 C40.6 32.2 33.8 39.8 24 44.4 C14.2 39.8 7.4 32.2 7.4 22 V10.8 A2.7 2.7 0 0 1 9.8 8.1 C14 7.6 18.8 6.2 24 4 Z"/>
    <g data-part="mark">
    <path class="s lt" d="M13.92 33 V31.42 A7.56 7.56 0 0 1 21.48 24.49 H26.52 A7.56 7.56 0 0 1 34.08 31.42 V33 Z"/>
    <g data-part="face">
    <path class="s lt" d="M18.8 17.25 A5.2 5.2 0 1 0 29.2 17.25 A5.2 5.2 0 1 0 18.8 17.25 Z"/>
    </g>
    </g>
    </g>`,
  pen: { 0: [20.6, 7.4] },
  parts: { shield: null, mark: "shield", face: "mark" },
  motion: [
    { verb: "press", part: "shield", depth: 2, sfx: "clink" },
    { verb: "ring", part: "face", pivot: [24, 22.6], amp: 16, cycles: 2, tone: "none", sfx: "greet", delay: 150 },
  ],
};
