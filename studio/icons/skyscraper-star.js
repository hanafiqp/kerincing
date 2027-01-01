// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skyscraper-star", label: "Skyscraper star", group: "Building actions", story: "Tower stands, star twirls", color: "#4A90FF", accent: "#FFC83D", accent2: "#8B5CF6",
  body: "stone", size: 9,
  glass: { front: ["mark"], back: ["base"] },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
    <g data-part="base">
    <g data-part="body">
    <path class="sh" d="M16.4 10 H31.6 A2.4 2.4 0 0 1 34 12.4 V42 A2.4 2.4 0 0 1 31.6 44.4 H16.4 A2.4 2.4 0 0 1 14 42 V12.4 A2.4 2.4 0 0 1 16.4 10 Z" fill="#3b70c9" transform="translate(0 1.6)"/>
    <path d="M16.4 10 H31.6 A2.4 2.4 0 0 1 34 12.4 V42 A2.4 2.4 0 0 1 31.6 44.4 H16.4 A2.4 2.4 0 0 1 14 42 V12.4 A2.4 2.4 0 0 1 16.4 10 Z" fill="#4A90FF"/>
    <circle cx="20" cy="17" r="1.9" fill="#fff"/>
    <circle cx="28" cy="17" r="1.9" fill="#fff"/>
    <circle cx="20" cy="24" r="1.9" fill="#fff"/>
    <circle cx="28" cy="24" r="1.9" fill="#fff"/>
    <circle cx="20" cy="31" r="1.9" fill="#fff"/>
    <circle cx="28" cy="31" r="1.9" fill="#fff"/>
    <circle cx="20" cy="38" r="1.9" fill="#fff"/>
    <circle cx="28" cy="38" r="1.9" fill="#fff"/>
    </g>
    <g data-part="top">
    <path class="sh" d="M25.8 11 A1.8 1.8 0 0 1 22.2 11 L22.2 3 A1.8 1.8 0 0 1 25.8 3 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M25.8 11 A1.8 1.8 0 0 1 22.2 11 L22.2 3 A1.8 1.8 0 0 1 25.8 3 Z" fill="#8B5CF6"/>
    <path class="sh" d="M6 25 H11 A2 2 0 0 1 13 27 V42.4 A2 2 0 0 1 11 44.4 H6 A2 2 0 0 1 4 42.4 V27 A2 2 0 0 1 6 25 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M6 25 H11 A2 2 0 0 1 13 27 V42.4 A2 2 0 0 1 11 44.4 H6 A2 2 0 0 1 4 42.4 V27 A2 2 0 0 1 6 25 Z" fill="#8B5CF6"/>
    <path class="sh" d="M37 20 H42 A2 2 0 0 1 44 22 V42.4 A2 2 0 0 1 42 44.4 H37 A2 2 0 0 1 35 42.4 V22 A2 2 0 0 1 37 20 Z" fill="#6b49c3" transform="translate(0 1.6)"/>
    <path d="M37 20 H42 A2 2 0 0 1 44 22 V42.4 A2 2 0 0 1 42 44.4 H37 A2 2 0 0 1 35 42.4 V22 A2 2 0 0 1 37 20 Z" fill="#8B5CF6"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="sh" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#c1993a" transform="translate(0 1.1)"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z" fill="#FFC83D"/>
    </g>
    </svg>`,
  glyph: `
    <g data-part="base">
    <g data-part="body">
    <path class="gap" d="M16.4 10 H31.6 A2.4 2.4 0 0 1 34 12.4 V42 A2.4 2.4 0 0 1 31.6 44.4 H16.4 A2.4 2.4 0 0 1 14 42 V12.4 A2.4 2.4 0 0 1 16.4 10 Z"/>
    <path d="M16.4 10 H31.6 A2.4 2.4 0 0 1 34 12.4 V42 A2.4 2.4 0 0 1 31.6 44.4 H16.4 A2.4 2.4 0 0 1 14 42 V12.4 A2.4 2.4 0 0 1 16.4 10 Z"/>
    <circle class="ko" cx="20" cy="17" r="1.9"/>
    <circle class="ko" cx="28" cy="17" r="1.9"/>
    <circle class="ko" cx="20" cy="24" r="1.9"/>
    <circle class="ko" cx="28" cy="24" r="1.9"/>
    <circle class="ko" cx="20" cy="31" r="1.9"/>
    <circle class="ko" cx="28" cy="31" r="1.9"/>
    <circle class="ko" cx="20" cy="38" r="1.9"/>
    <circle class="ko" cx="28" cy="38" r="1.9"/>
    </g>
    <g data-part="top">
    <path class="gap" d="M25.8 11 A1.8 1.8 0 0 1 22.2 11 L22.2 3 A1.8 1.8 0 0 1 25.8 3 Z"/>
    <path d="M25.8 11 A1.8 1.8 0 0 1 22.2 11 L22.2 3 A1.8 1.8 0 0 1 25.8 3 Z"/>
    <path class="gap" d="M6 25 H11 A2 2 0 0 1 13 27 V42.4 A2 2 0 0 1 11 44.4 H6 A2 2 0 0 1 4 42.4 V27 A2 2 0 0 1 6 25 Z"/>
    <path d="M6 25 H11 A2 2 0 0 1 13 27 V42.4 A2 2 0 0 1 11 44.4 H6 A2 2 0 0 1 4 42.4 V27 A2 2 0 0 1 6 25 Z"/>
    <path class="gap" d="M37 20 H42 A2 2 0 0 1 44 22 V42.4 A2 2 0 0 1 42 44.4 H37 A2 2 0 0 1 35 42.4 V22 A2 2 0 0 1 37 20 Z"/>
    <path d="M37 20 H42 A2 2 0 0 1 44 22 V42.4 A2 2 0 0 1 42 44.4 H37 A2 2 0 0 1 35 42.4 V22 A2 2 0 0 1 37 20 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="gap" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    <path d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  line: `
    <g data-part="base">
    <g data-part="body">
    <path class="s" d="M16.4 10 H31.6 A2.4 2.4 0 0 1 34 12.4 V42 A2.4 2.4 0 0 1 31.6 44.4 H16.4 A2.4 2.4 0 0 1 14 42 V12.4 A2.4 2.4 0 0 1 16.4 10 Z"/>
    <circle class="dot" cx="20" cy="17" r="1.61"/>
    <circle class="dot" cx="28" cy="17" r="1.61"/>
    <circle class="dot" cx="20" cy="24" r="1.61"/>
    <circle class="dot" cx="28" cy="24" r="1.61"/>
    <circle class="dot" cx="20" cy="31" r="1.61"/>
    <circle class="dot" cx="28" cy="31" r="1.61"/>
    <circle class="dot" cx="20" cy="38" r="1.61"/>
    <circle class="dot" cx="28" cy="38" r="1.61"/>
    </g>
    <g data-part="top">
    <path class="s a2" d="M25.8 11 A1.8 1.8 0 0 1 22.2 11 L22.2 3 A1.8 1.8 0 0 1 25.8 3 Z"/>
    <path class="s a2" d="M6 25 H11 A2 2 0 0 1 13 27 V42.4 A2 2 0 0 1 11 44.4 H6 A2 2 0 0 1 4 42.4 V27 A2 2 0 0 1 6 25 Z"/>
    <path class="s a2" d="M37 20 H42 A2 2 0 0 1 44 22 V42.4 A2 2 0 0 1 42 44.4 H37 A2 2 0 0 1 35 42.4 V22 A2 2 0 0 1 37 20 Z"/>
    </g>
    </g>
    <g data-part="mark">
    <path class="s ac" d="M35.6 24.8 L38.66 30.99 L45.49 31.99 L40.55 36.81 L41.71 43.61 L35.6 40.4 L29.49 43.61 L30.65 36.81 L25.71 31.99 L32.54 30.99 Z"/>
    </g>`,
  pen: { 0: [92.6, 7.2], 9: "M24 11.3 L24 2.7" },
  parts: { base: null, body: "base", top: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "stamp", part: "base" },
    { verb: "spin", part: "mark", pivot: [35.6, 35.2], turns: 1, duration: 700, sfx: "sparkle", delay: 150 },
  ],
};
