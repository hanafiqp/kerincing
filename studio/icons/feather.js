// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "feather", label: "Feather", group: "Tales & fantasy", story: "Floats down", color: "#4A90FF", accent: "#FFBE2E",
  body: "cloth", size: 0.1,
  glass: { front: ["feather"], back: ["quill"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="quill">
    <path class="sh" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z" fill="#FFBE2E"/>
    </g>
    <g data-part="feather">
    <path class="sh" d="M13 33 C9 20 18 7 43 4 C44 14 41 21 36 25 L31 25 L33 28 C27 33 20 35 13 33 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M13 33 C9 20 18 7 43 4 C44 14 41 21 36 25 L31 25 L33 28 C27 33 20 35 13 33 Z" fill="#4A90FF"/>
    <path d="M17 30.4 L33 14" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="quill">
    <path class="gap" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    <path d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    </g>
    <g data-part="feather">
    <path class="gap" d="M13 33 C9 20 18 7 43 4 C44 14 41 21 36 25 L31 25 L33 28 C27 33 20 35 13 33 Z"/>
    <path d="M13 33 C9 20 18 7 43 4 C44 14 41 21 36 25 L31 25 L33 28 C27 33 20 35 13 33 Z"/>
    <path class="ko" d="M17.07 30.47 Q18 31.38 18.91 30.45 L33.1 15.91 Q34 14.98 33.07 14.07 L32.93 13.93 Q32 13.02 31.09 13.95 L16.9 28.49 Q16 29.42 16.93 30.33 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="quill">
    <path class="s ac" d="M6.41 44.41 A2 2 0 0 1 3.59 41.59 L18.59 26.59 A2 2 0 0 1 21.41 29.41 Z"/>
    </g>
    <g data-part="feather">
    <path class="s" d="M13 33 C9 20 18 7 43 4 C44 14 41 21 36 25 L31 25 L33 28 C27 33 20 35 13 33 Z"/>
    <path d="M17 30.4 L33 14"/>
    </g>
    </g>`,
  pen: { 0: "M4.65 43.35 L20.35 27.65", 1: [50, 7.1] },
  parts: { all: null, quill: "all", feather: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [6, 42], amp: 12, cycles: 2, tone: "none", sfx: "wind" },
  ],
};
