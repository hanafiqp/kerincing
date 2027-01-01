// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ai-mail", label: "Ai mail", group: "AI & data", story: "The reply is ready", color: "#16B8C4", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["mail"], back: [], top: ["spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="mail">
    <path class="sh" d="M8 14 H36 A5 5 0 0 1 41 19 V38 A5 5 0 0 1 36 43 H8 A5 5 0 0 1 3 38 V19 A5 5 0 0 1 8 14 Z" fill="#148d9e" transform="translate(0 1.6)"/>
    <path d="M8 14 H36 A5 5 0 0 1 41 19 V38 A5 5 0 0 1 36 43 H8 A5 5 0 0 1 3 38 V19 A5 5 0 0 1 8 14 Z" fill="#16B8C4"/>
    <path d="M8 21 L22 31 L36 21" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="mail">
    <path class="gap" d="M8 14 H36 A5 5 0 0 1 41 19 V38 A5 5 0 0 1 36 43 H8 A5 5 0 0 1 3 38 V19 A5 5 0 0 1 8 14 Z"/>
    <path d="M8 14 H36 A5 5 0 0 1 41 19 V38 A5 5 0 0 1 36 43 H8 A5 5 0 0 1 3 38 V19 A5 5 0 0 1 8 14 Z"/>
    <path class="ko" d="M7.92 21.11 Q6.93 22.49 8.32 23.48 L21.35 32.79 Q22 33.26 22.65 32.79 L35.68 23.48 Q37.07 22.49 36.08 21.11 L35.92 20.89 Q34.93 19.51 33.55 20.49 L22.65 28.28 Q22 28.74 21.35 28.28 L10.45 20.49 Q9.07 19.51 8.08 20.89 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    <path d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    </g>`,
  line: `
    <g data-part="mail">
    <path class="s" d="M8 14 H36 A5 5 0 0 1 41 19 V38 A5 5 0 0 1 36 43 H8 A5 5 0 0 1 3 38 V19 A5 5 0 0 1 8 14 Z"/>
    <path d="M8 21 L22 31 L36 21"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    </g>`,
  pen: { 0: [44.6, 7.4] },
  parts: { mail: null, spark: null },
  motion: [
    { verb: "press", part: "mail", depth: 1.6, sfx: "rustle" },
    { verb: "pop", part: "spark", scale: 1.16, sfx: "none", delay: 120 },
  ],
};
