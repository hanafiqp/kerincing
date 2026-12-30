// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "aspect-ratio", label: "Aspect ratio", group: "Align & arrange", story: "Stretches corner to corner", color: "#8B6CFF",
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="frame">
    <path class="sh" d="M9 9 H39 A6 6 0 0 1 45 15 V33 A6 6 0 0 1 39 39 H9 A6 6 0 0 1 3 33 V15 A6 6 0 0 1 9 9 Z" fill="#6b55c9" transform="translate(0 1.6)"/>
    <path d="M9 9 H39 A6 6 0 0 1 45 15 V33 A6 6 0 0 1 39 39 H9 A6 6 0 0 1 3 33 V15 A6 6 0 0 1 9 9 Z" fill="#8B6CFF"/>
    <path d="M11 23 L11 17 L17 17 M37 25 L37 31 L31 31" fill="none" stroke="#fff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="frame">
    <path class="gap" d="M9 9 H39 A6 6 0 0 1 45 15 V33 A6 6 0 0 1 39 39 H9 A6 6 0 0 1 3 33 V15 A6 6 0 0 1 9 9 Z"/>
    <path d="M9 9 H39 A6 6 0 0 1 45 15 V33 A6 6 0 0 1 39 39 H9 A6 6 0 0 1 3 33 V15 A6 6 0 0 1 9 9 Z"/>
    <path class="ko" d="M11.15 23 Q13.05 23 13.05 21.1 L13.05 19.85 Q13.05 19.05 13.85 19.05 L15.1 19.05 Q17 19.05 17 17.15 L17 16.85 Q17 14.95 15.1 14.95 L9.75 14.95 Q8.95 14.95 8.95 15.75 L8.95 21.1 Q8.95 23 10.85 23 Z"/>
    <path class="ko" d="M36.85 25 Q34.95 25 34.95 26.9 L34.95 28.15 Q34.95 28.95 34.15 28.95 L32.9 28.95 Q31 28.95 31 30.85 L31 31.15 Q31 33.05 32.9 33.05 L38.25 33.05 Q39.05 33.05 39.05 32.25 L39.05 26.9 Q39.05 25 37.15 25 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="frame">
    <path class="s" d="M9 9 H39 A6 6 0 0 1 45 15 V33 A6 6 0 0 1 39 39 H9 A6 6 0 0 1 3 33 V15 A6 6 0 0 1 9 9 Z"/>
    <path d="M11 23 L11 17 L17 17 M37 25 L37 31 L31 31"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { all: null, frame: "all" },
  motion: [
    { verb: "pop", part: "all", scale: 1.07, material: "leather", sfx: "grow" },
  ],
};
