// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "closed-umbrella", label: "Closed umbrella", group: "Jewelry & extras", story: "Dry for now", color: "#4A90FF", accent: "#C98A3A",
  body: "cloth", size: 0.5,
  glass: { front: ["cloth"], back: ["handle"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="handle">
    <path class="sh" d="M23.8 30 Q21.8 30 21.8 32 L21.8 38.5 Q21.8 40.8 19.5 40.8 L18.6 40.8 Q17.2 40.8 17.2 39.4 L17.2 39.4 Q17.2 38 15.8 38 L14.8 38 Q12.8 38 12.8 40 L12.8 41.6 Q12.8 45.2 16.4 45.2 L22.2 45.2 Q26.2 45.2 26.2 41.2 L26.2 32 Q26.2 30 24.2 30 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M23.8 30 Q21.8 30 21.8 32 L21.8 38.5 Q21.8 40.8 19.5 40.8 L18.6 40.8 Q17.2 40.8 17.2 39.4 L17.2 39.4 Q17.2 38 15.8 38 L14.8 38 Q12.8 38 12.8 40 L12.8 41.6 Q12.8 45.2 16.4 45.2 L22.2 45.2 Q26.2 45.2 26.2 41.2 L26.2 32 Q26.2 30 24.2 30 Z" fill="#C98A3A"/>
    </g>
    <g data-part="cloth">
    <path class="sh" d="M24 2 L34 27 C31 31 28 29 24 32 C20 29 17 31 14 27 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M24 2 L34 27 C31 31 28 29 24 32 C20 29 17 31 14 27 Z" fill="#4A90FF"/>
    <path d="M24 9 L24 26" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="handle">
    <path class="gap" d="M23.8 30 Q21.8 30 21.8 32 L21.8 38.5 Q21.8 40.8 19.5 40.8 L18.6 40.8 Q17.2 40.8 17.2 39.4 L17.2 39.4 Q17.2 38 15.8 38 L14.8 38 Q12.8 38 12.8 40 L12.8 41.6 Q12.8 45.2 16.4 45.2 L22.2 45.2 Q26.2 45.2 26.2 41.2 L26.2 32 Q26.2 30 24.2 30 Z"/>
    <path d="M23.8 30 Q21.8 30 21.8 32 L21.8 38.5 Q21.8 40.8 19.5 40.8 L18.6 40.8 Q17.2 40.8 17.2 39.4 L17.2 39.4 Q17.2 38 15.8 38 L14.8 38 Q12.8 38 12.8 40 L12.8 41.6 Q12.8 45.2 16.4 45.2 L22.2 45.2 Q26.2 45.2 26.2 41.2 L26.2 32 Q26.2 30 24.2 30 Z"/>
    </g>
    <g data-part="cloth">
    <path class="gap" d="M24 2 L34 27 C31 31 28 29 24 32 C20 29 17 31 14 27 Z"/>
    <path d="M24 2 L34 27 C31 31 28 29 24 32 C20 29 17 31 14 27 Z"/>
    <path class="ko" d="M23.89 9 Q22.49 9 22.49 10.4 L22.49 24.6 Q22.49 26 23.89 26 L24.11 26 Q25.51 26 25.51 24.6 L25.51 10.4 Q25.51 9 24.11 9 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="handle">
    <path class="s ac" d="M23.8 30 Q21.8 30 21.8 32 L21.8 38.5 Q21.8 40.8 19.5 40.8 L18.6 40.8 Q17.2 40.8 17.2 39.4 L17.2 39.4 Q17.2 38 15.8 38 L14.8 38 Q12.8 38 12.8 40 L12.8 41.6 Q12.8 45.2 16.4 45.2 L22.2 45.2 Q26.2 45.2 26.2 41.2 L26.2 32 Q26.2 30 24.2 30 Z"/>
    </g>
    <g data-part="cloth">
    <path class="s" d="M24 2 L34 27 C31 31 28 29 24 32 C20 29 17 31 14 27 Z"/>
    <path d="M24 9 L24 26"/>
    </g>
    </g>`,
  pen: { 0: "M24 30 L24 38.5 Q24 43 19.5 43 L17.5 43 Q15 43 15 40.5 L15 38", 1: [11, 6.2] },
  parts: { all: null, handle: "all", cloth: "all" },
  motion: [
    { verb: "ring", part: "all", pivot: [24, 42], amp: 7, cycles: 2, tone: "none", sfx: "rustle" },
  ],
};
