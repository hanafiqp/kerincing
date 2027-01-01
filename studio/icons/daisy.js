// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "daisy", label: "Daisy", group: "Plants", story: "Loves me, loves me not", color: "#8FB4E8", accent: "#FFBE2E",
  body: "plant", size: 0.4,
  glass: { front: ["stem", "petals"], back: [], top: ["eye"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="stem">
    <path class="sh" d="M22 26 A2 2 0 0 1 26 26 L26 45 A2 2 0 0 1 22 45 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M22 26 A2 2 0 0 1 26 26 L26 45 A2 2 0 0 1 22 45 Z" fill="#2FC274"/>
    <path class="sh" d="M24 42 C18 41 13 37 12 32 C18 32 23 35 24 42 Z" fill="#279562" transform="translate(0 1.6)"/>
    <path d="M24 42 C18 41 13 37 12 32 C18 32 23 35 24 42 Z" fill="#2FC274"/>
    </g>
    <g data-part="petals">
    <path class="sh" d="M24 17 C19 11 19 2 24 2 C29 2 29 11 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C19 11 19 2 24 2 C29 2 29 11 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C24.71 9.22 31.07 2.86 34.61 6.39 C38.14 9.93 31.78 16.29 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C24.71 9.22 31.07 2.86 34.61 6.39 C38.14 9.93 31.78 16.29 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C30 12 39 12 39 17 C39 22 30 22 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C30 12 39 12 39 17 C39 22 30 22 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C31.78 17.71 38.14 24.07 34.61 27.61 C31.07 31.14 24.71 24.78 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C31.78 17.71 38.14 24.07 34.61 27.61 C31.07 31.14 24.71 24.78 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C29 23 29 32 24 32 C19 32 19 23 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C29 23 29 32 24 32 C19 32 19 23 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C23.29 24.78 16.93 31.14 13.39 27.61 C9.86 24.07 16.22 17.71 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C23.29 24.78 16.93 31.14 13.39 27.61 C9.86 24.07 16.22 17.71 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C18 22 9 22 9 17 C9 12 18 12 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C18 22 9 22 9 17 C9 12 18 12 24 17 Z" fill="#8FB4E8"/>
    <path class="sh" d="M24 17 C16.22 16.29 9.86 9.93 13.39 6.39 C16.93 2.86 23.29 9.22 24 17 Z" fill="#6e8ab8" transform="translate(0 1.6)"/>
    <path d="M24 17 C16.22 16.29 9.86 9.93 13.39 6.39 C16.93 2.86 23.29 9.22 24 17 Z" fill="#8FB4E8"/>
    </g>
    <g data-part="eye">
    <path class="sh" d="M18.8 17 A5.2 5.2 0 1 0 29.2 17 A5.2 5.2 0 1 0 18.8 17 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M18.8 17 A5.2 5.2 0 1 0 29.2 17 A5.2 5.2 0 1 0 18.8 17 Z" fill="#FFBE2E"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="stem">
    <path class="gap" d="M22 26 A2 2 0 0 1 26 26 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path d="M22 26 A2 2 0 0 1 26 26 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path class="gap" d="M24 42 C18 41 13 37 12 32 C18 32 23 35 24 42 Z"/>
    <path d="M24 42 C18 41 13 37 12 32 C18 32 23 35 24 42 Z"/>
    </g>
    <g data-part="petals">
    <path class="gap" d="M24 17 C19 11 19 2 24 2 C29 2 29 11 24 17 Z"/>
    <path d="M24 17 C19 11 19 2 24 2 C29 2 29 11 24 17 Z"/>
    <path class="gap" d="M24 17 C24.71 9.22 31.07 2.86 34.61 6.39 C38.14 9.93 31.78 16.29 24 17 Z"/>
    <path d="M24 17 C24.71 9.22 31.07 2.86 34.61 6.39 C38.14 9.93 31.78 16.29 24 17 Z"/>
    <path class="gap" d="M24 17 C30 12 39 12 39 17 C39 22 30 22 24 17 Z"/>
    <path d="M24 17 C30 12 39 12 39 17 C39 22 30 22 24 17 Z"/>
    <path class="gap" d="M24 17 C31.78 17.71 38.14 24.07 34.61 27.61 C31.07 31.14 24.71 24.78 24 17 Z"/>
    <path d="M24 17 C31.78 17.71 38.14 24.07 34.61 27.61 C31.07 31.14 24.71 24.78 24 17 Z"/>
    <path class="gap" d="M24 17 C29 23 29 32 24 32 C19 32 19 23 24 17 Z"/>
    <path d="M24 17 C29 23 29 32 24 32 C19 32 19 23 24 17 Z"/>
    <path class="gap" d="M24 17 C23.29 24.78 16.93 31.14 13.39 27.61 C9.86 24.07 16.22 17.71 24 17 Z"/>
    <path d="M24 17 C23.29 24.78 16.93 31.14 13.39 27.61 C9.86 24.07 16.22 17.71 24 17 Z"/>
    <path class="gap" d="M24 17 C18 22 9 22 9 17 C9 12 18 12 24 17 Z"/>
    <path d="M24 17 C18 22 9 22 9 17 C9 12 18 12 24 17 Z"/>
    <path class="gap" d="M24 17 C16.22 16.29 9.86 9.93 13.39 6.39 C16.93 2.86 23.29 9.22 24 17 Z"/>
    <path d="M24 17 C16.22 16.29 9.86 9.93 13.39 6.39 C16.93 2.86 23.29 9.22 24 17 Z"/>
    </g>
    <g data-part="eye">
    <path class="gap" d="M18.8 17 A5.2 5.2 0 1 0 29.2 17 A5.2 5.2 0 1 0 18.8 17 Z"/>
    <path d="M18.8 17 A5.2 5.2 0 1 0 29.2 17 A5.2 5.2 0 1 0 18.8 17 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="stem">
    <path class="s ac" d="M22 26 A2 2 0 0 1 26 26 L26 45 A2 2 0 0 1 22 45 Z"/>
    <path class="s ac" d="M24 42 C18 41 13 37 12 32 C18 32 23 35 24 42 Z"/>
    </g>
    <g data-part="petals">
    <path class="s" d="M24 17 C19 11 19 2 24 2 C29 2 29 11 24 17 Z"/>
    <path class="s" d="M24 17 C24.71 9.22 31.07 2.86 34.61 6.39 C38.14 9.93 31.78 16.29 24 17 Z"/>
    <path class="s" d="M24 17 C30 12 39 12 39 17 C39 22 30 22 24 17 Z"/>
    <path class="s" d="M24 17 C31.78 17.71 38.14 24.07 34.61 27.61 C31.07 31.14 24.71 24.78 24 17 Z"/>
    <path class="s" d="M24 17 C29 23 29 32 24 32 C19 32 19 23 24 17 Z"/>
    <path class="s" d="M24 17 C23.29 24.78 16.93 31.14 13.39 27.61 C9.86 24.07 16.22 17.71 24 17 Z"/>
    <path class="s" d="M24 17 C18 22 9 22 9 17 C9 12 18 12 24 17 Z"/>
    <path class="s" d="M24 17 C16.22 16.29 9.86 9.93 13.39 6.39 C16.93 2.86 23.29 9.22 24 17 Z"/>
    </g>
    <g data-part="eye">
    <path class="s ac" d="M18.8 17 A5.2 5.2 0 1 0 29.2 17 A5.2 5.2 0 1 0 18.8 17 Z"/>
    </g>
    </g>`,
  pen: { 0: "M24 25.5 L24 45.5", 1: "M13.08 32.73 L23.32 40.76" },
  parts: { all: null, stem: "all", petals: "all", eye: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 45], amp: 6, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
