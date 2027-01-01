// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "ai-video", label: "AI video", group: "AI & data", story: "Scene one, made up", color: "#8B5CF6", accent: "#FFBE2E",
  body: "ui", size: 0.5,
  glass: { front: ["frame"], back: [], top: ["play", "spark"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="frame">
    <path class="sh" d="M9 10 H35 A6 6 0 0 1 41 16 V37 A6 6 0 0 1 35 43 H9 A6 6 0 0 1 3 37 V16 A6 6 0 0 1 9 10 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M9 10 H35 A6 6 0 0 1 41 16 V37 A6 6 0 0 1 35 43 H9 A6 6 0 0 1 3 37 V16 A6 6 0 0 1 9 10 Z" fill="#8B5CF6"/>
    </g>
    <g data-part="play">
    <path class="sh" d="M17 21 Q17 18.6 19.04 19.86 L27.96 25.34 Q30 26.6 27.96 27.86 L19.04 33.34 Q17 34.6 17 32.2 Z" fill="#c110NaN" transform="translate(0 1.6)"/>
    <path d="M17 21 Q17 18.6 19.04 19.86 L27.96 25.34 Q30 26.6 27.96 27.86 L19.04 33.34 Q17 34.6 17 32.2 Z" fill="#fff"/>
    </g>
    <g data-part="spark">
    <path class="sh" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z" fill="#c1922f" transform="translate(0 1.6)"/>
    <path d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z" fill="#FFBE2E"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="frame">
    <path class="gap" d="M9 10 H35 A6 6 0 0 1 41 16 V37 A6 6 0 0 1 35 43 H9 A6 6 0 0 1 3 37 V16 A6 6 0 0 1 9 10 Z"/>
    <path d="M9 10 H35 A6 6 0 0 1 41 16 V37 A6 6 0 0 1 35 43 H9 A6 6 0 0 1 3 37 V16 A6 6 0 0 1 9 10 Z"/>
    </g>
    <g data-part="play">
    <path class="gap" d="M17 21 Q17 18.6 19.04 19.86 L27.96 25.34 Q30 26.6 27.96 27.86 L19.04 33.34 Q17 34.6 17 32.2 Z"/>
    <path d="M17 21 Q17 18.6 19.04 19.86 L27.96 25.34 Q30 26.6 27.96 27.86 L19.04 33.34 Q17 34.6 17 32.2 Z"/>
    </g>
    <g data-part="spark">
    <path class="gap" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    <path d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    </g>`,
  line: `
    <g data-part="frame">
    <path class="s" d="M9 10 H35 A6 6 0 0 1 41 16 V37 A6 6 0 0 1 35 43 H9 A6 6 0 0 1 3 37 V16 A6 6 0 0 1 9 10 Z"/>
    </g>
    <g data-part="play">
    <path class="s ac" d="M17 21 Q17 18.6 19.04 19.86 L27.96 25.34 Q30 26.6 27.96 27.86 L19.04 33.34 Q17 34.6 17 32.2 Z"/>
    </g>
    <g data-part="spark">
    <path class="s ac" d="M38 2.5999999999999996 C39.504 9.18 40.82 10.496 47.4 12 C40.82 13.504 39.504 14.82 38 21.4 C36.496 14.82 35.18 13.504 28.6 12 C35.18 10.496 36.496 9.18 38 2.5999999999999996 Z"/>
    </g>`,
  pen: { 0: [47, 7.4] },
  parts: { frame: null, play: null, spark: null },
  motion: [
    { verb: "pop", part: "play", scale: 1.14, sfx: "play" },
    { verb: "pop", part: "spark", scale: 1.16, sfx: "none", delay: 120 },
  ],
};
