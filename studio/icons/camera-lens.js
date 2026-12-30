// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "camera-lens", label: "Camera lens", group: "Photo & video", story: "Racks focus", color: "#6C7BA8", accent: "#4A90FF",
  body: "glass", size: 0.8,
  glass: { front: ["ring"], back: ["glass"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="ring">
    <path class="sh" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#546089" transform="translate(0 1.6)"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z" fill="#6C7BA8"/>
    </g>
    <g data-part="glass">
    <path class="sh" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z" fill="#4A90FF"/>
    <path d="M31.29 25.28 L30.76 27.01 L29.83 28.56 L28.56 29.83 L27.01 30.76 L25.28 31.29" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="19.6" cy="19.6" r="2.6" fill="#fff"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="ring">
    <path class="gap" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    <path d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="glass">
    <path class="gap" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path class="ko" d="M30.72 25.11 Q29.94 24.87 29.71 25.65 L29.68 25.74 Q29.47 26.43 29.09 27.06 L29.09 27.06 Q28.72 27.69 28.2 28.2 L28.2 28.2 Q27.69 28.72 27.06 29.09 L27.06 29.09 Q26.43 29.47 25.74 29.68 L25.65 29.71 Q24.87 29.94 25.11 30.72 L25.41 31.69 Q25.7 32.63 26.64 32.34 L26.82 32.29 Q27.59 32.05 28.27 31.64 L28.74 31.36 Q29.43 30.95 29.99 30.38 L30.38 29.99 Q30.95 29.43 31.36 28.74 L31.64 28.27 Q32.05 27.59 32.29 26.82 L32.34 26.64 Q32.63 25.7 31.69 25.41 Z"/>
    <circle class="ko" cx="19.6" cy="19.6" r="2.6"/>
    </g>`,
  line: `
    <g data-part="ring">
    <path class="s" d="M3.4 24 A20.6 20.6 0 1 0 44.6 24 A20.6 20.6 0 1 0 3.4 24 Z"/>
    </g>
    <g data-part="glass">
    <path class="s ac" d="M11.6 24 A12.4 12.4 0 1 0 36.4 24 A12.4 12.4 0 1 0 11.6 24 Z"/>
    <path d="M31.29 25.28 L30.76 27.01 L29.83 28.56 L28.56 29.83 L27.01 30.76 L25.28 31.29"/>
    <circle class="dot" cx="19.6" cy="19.6" r="2.21"/>
    </g>`,
  pen: { 0: [73.4, 7.4] },
  parts: { ring: null, glass: null },
  motion: [
    { verb: "ring", part: "ring", pivot: [24, 24], amp: 20, cycles: 1, tone: "none", sfx: "shutter" },
  ],
};
