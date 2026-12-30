// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "doormat", label: "Doormat", group: "Home & furniture", story: "Wipe your feet", color: "#C98A3A",
  body: "cloth", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="all">
    <g data-part="mat">
    <path class="sh" d="M7 12 H41 A3.4 3.4 0 0 1 44.4 15.4 V32.6 A3.4 3.4 0 0 1 41 36 H7 A3.4 3.4 0 0 1 3.6 32.6 V15.4 A3.4 3.4 0 0 1 7 12 Z" fill="#996b37" transform="translate(0 1.6)"/>
    <path d="M7 12 H41 A3.4 3.4 0 0 1 44.4 15.4 V32.6 A3.4 3.4 0 0 1 41 36 H7 A3.4 3.4 0 0 1 3.6 32.6 V15.4 A3.4 3.4 0 0 1 7 12 Z" fill="#C98A3A"/>
    <path d="M24 30.9 C20.43 28.38 16.65 25.44 16.65 22.08 C16.65 17.67 22.11 16.83 24 20.82 C25.89 16.83 31.35 17.67 31.35 22.08 C31.35 25.44 27.57 28.38 24 30.9 Z" fill="#f3e5d4"/>
    <path d="M9 17.6 L9 30.4 M39 17.6 L39 30.4" fill="none" stroke="#996b37" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    </g>
    </svg>`,
  glyph: `
    <g data-part="all">
    <g data-part="mat">
    <path class="gap" d="M7 12 H41 A3.4 3.4 0 0 1 44.4 15.4 V32.6 A3.4 3.4 0 0 1 41 36 H7 A3.4 3.4 0 0 1 3.6 32.6 V15.4 A3.4 3.4 0 0 1 7 12 Z"/>
    <path d="M7 12 H41 A3.4 3.4 0 0 1 44.4 15.4 V32.6 A3.4 3.4 0 0 1 41 36 H7 A3.4 3.4 0 0 1 3.6 32.6 V15.4 A3.4 3.4 0 0 1 7 12 Z"/>
    <path class="ko" d="M24 30.9 C20.43 28.38 16.65 25.44 16.65 22.08 C16.65 17.67 22.11 16.83 24 20.82 C25.89 16.83 31.35 17.67 31.35 22.08 C31.35 25.44 27.57 28.38 24 30.9 Z"/>
    <path class="ko" d="M8.9 17.6 Q7.6 17.6 7.6 18.9 L7.6 29.1 Q7.6 30.4 8.9 30.4 L9.1 30.4 Q10.4 30.4 10.4 29.1 L10.4 18.9 Q10.4 17.6 9.1 17.6 Z"/>
    <path class="ko" d="M38.9 17.6 Q37.6 17.6 37.6 18.9 L37.6 29.1 Q37.6 30.4 38.9 30.4 L39.1 30.4 Q40.4 30.4 40.4 29.1 L40.4 18.9 Q40.4 17.6 39.1 17.6 Z"/>
    </g>
    </g>`,
  line: `
    <g data-part="all">
    <g data-part="mat">
    <path class="s" d="M7 12 H41 A3.4 3.4 0 0 1 44.4 15.4 V32.6 A3.4 3.4 0 0 1 41 36 H7 A3.4 3.4 0 0 1 3.6 32.6 V15.4 A3.4 3.4 0 0 1 7 12 Z"/>
    <path class="s lt" d="M24 30.9 C20.43 28.38 16.65 25.44 16.65 22.08 C16.65 17.67 22.11 16.83 24 20.82 C25.89 16.83 31.35 17.67 31.35 22.08 C31.35 25.44 27.57 28.38 24 30.9 Z"/>
    <path d="M9 17.6 L9 30.4 M39 17.6 L39 30.4"/>
    </g>
    </g>`,
  pen: { 0: [41, 7.4] },
  parts: { all: null, mat: "all" },
  motion: [
    { verb: "press", part: "all", depth: 2, sfx: "rustle" },
  ],
};
