// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "stingray", label: "Stingray", group: "Sea animals", story: "Flies under water", color: "#8B5CF6", accent: "#26315C",
  body: "creature", size: 2,
  glass: { front: ["body"], back: ["tail"], top: [] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="tail">
    <path class="sh" d="M23.9 31.03 Q22.37 31.47 22.8 33.01 L23.27 34.62 Q24.17 37.78 22.54 40.63 L20.92 43.46 Q20.52 44.16 21.22 44.55 L22.78 45.45 Q23.48 45.84 23.87 45.15 L25.85 41.69 Q27.83 38.22 26.73 34.38 L26.07 32.07 Q25.63 30.53 24.1 30.97 Z" fill="#202951" transform="translate(0 1.6)"/>
    <path d="M23.9 31.03 Q22.37 31.47 22.8 33.01 L23.27 34.62 Q24.17 37.78 22.54 40.63 L20.92 43.46 Q20.52 44.16 21.22 44.55 L22.78 45.45 Q23.48 45.84 23.87 45.15 L25.85 41.69 Q27.83 38.22 26.73 34.38 L26.07 32.07 Q25.63 30.53 24.1 30.97 Z" fill="#26315C"/>
    </g>
    <g data-part="body">
    <path class="sh" d="M24 4 C30 6 45 17 46 24 C38 24 33 29 24 34 C15 29 10 24 2 24 C3 17 18 6 24 4 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M24 4 C30 6 45 17 46 24 C38 24 33 29 24 34 C15 29 10 24 2 24 C3 17 18 6 24 4 Z" fill="#8B5CF6"/>
    <circle cx="20" cy="13" r="1.9" fill="#fff"/>
    <circle cx="28" cy="13" r="1.9" fill="#fff"/>
    <circle cx="16" cy="22" r="1.5" fill="#fff"/>
    <circle cx="24" cy="24" r="1.5" fill="#fff"/>
    <circle cx="32" cy="22" r="1.5" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="tail">
    <path class="gap" d="M23.9 31.03 Q22.37 31.47 22.8 33.01 L23.27 34.62 Q24.17 37.78 22.54 40.63 L20.92 43.46 Q20.52 44.16 21.22 44.55 L22.78 45.45 Q23.48 45.84 23.87 45.15 L25.85 41.69 Q27.83 38.22 26.73 34.38 L26.07 32.07 Q25.63 30.53 24.1 30.97 Z"/>
    <path d="M23.9 31.03 Q22.37 31.47 22.8 33.01 L23.27 34.62 Q24.17 37.78 22.54 40.63 L20.92 43.46 Q20.52 44.16 21.22 44.55 L22.78 45.45 Q23.48 45.84 23.87 45.15 L25.85 41.69 Q27.83 38.22 26.73 34.38 L26.07 32.07 Q25.63 30.53 24.1 30.97 Z"/>
    </g>
    <g data-part="body">
    <path class="gap" d="M24 4 C30 6 45 17 46 24 C38 24 33 29 24 34 C15 29 10 24 2 24 C3 17 18 6 24 4 Z"/>
    <path d="M24 4 C30 6 45 17 46 24 C38 24 33 29 24 34 C15 29 10 24 2 24 C3 17 18 6 24 4 Z"/>
    <circle class="ko" cx="20" cy="13" r="1.9"/>
    <circle class="ko" cx="28" cy="13" r="1.9"/>
    <circle class="ko" cx="16" cy="22" r="1.5"/>
    <circle class="ko" cx="24" cy="24" r="1.5"/>
    <circle class="ko" cx="32" cy="22" r="1.5"/>
    </g>`,
  line: `
    <g data-part="tail">
    <path class="s ac" d="M23.9 31.03 Q22.37 31.47 22.8 33.01 L23.27 34.62 Q24.17 37.78 22.54 40.63 L20.92 43.46 Q20.52 44.16 21.22 44.55 L22.78 45.45 Q23.48 45.84 23.87 45.15 L25.85 41.69 Q27.83 38.22 26.73 34.38 L26.07 32.07 Q25.63 30.53 24.1 30.97 Z"/>
    </g>
    <g data-part="body">
    <path class="s" d="M24 4 C30 6 45 17 46 24 C38 24 33 29 24 34 C15 29 10 24 2 24 C3 17 18 6 24 4 Z"/>
    <circle class="dot" cx="20" cy="13" r="1.61"/>
    <circle class="dot" cx="28" cy="13" r="1.61"/>
    <circle class="dot" cx="16" cy="22" r="1.3"/>
    <circle class="dot" cx="24" cy="24" r="1.3"/>
    <circle class="dot" cx="32" cy="22" r="1.3"/>
    </g>`,
  pen: { 0: "M24 31 L25 34.5 Q26 38 24.19 41.16 L22 45", 1: [12.2, 7.4] },
  parts: { tail: null, body: null },
  motion: [
    { verb: "pop", part: "body", scale: 1.06, sfx: "water" },
    { verb: "ring", part: "tail", pivot: [24, 31], amp: 9, cycles: 2, tone: "none", sfx: "none" },
  ],
};
