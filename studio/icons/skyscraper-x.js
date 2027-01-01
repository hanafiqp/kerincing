// Written by tools/family/make.mjs. Change the drawing there, so the whole family follows.
export default {
  name: "skyscraper-x", label: "Skyscraper x", group: "Building actions", story: "Tower stands, x shakes no", color: "#4A90FF", accent: "#FF5263", accent2: "#8B5CF6",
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
    <path class="sh" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#c14256" transform="translate(0 1.1)"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z" fill="#FF5263"/>
    <path d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z" fill="#fff"/>
    <path d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z" fill="#fff"/>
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
    <path class="gap" d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path d="M26.9 34.6 A8.7 8.7 0 1 0 44.3 34.6 A8.7 8.7 0 1 0 26.9 34.6 Z"/>
    <path class="ko" d="M31.67 32.73 A1.45 1.45 0 0 1 33.73 30.67 L39.53 36.47 A1.45 1.45 0 0 1 37.47 38.53 Z"/>
    <path class="ko" d="M37.47 30.67 A1.45 1.45 0 0 1 39.53 32.73 L33.73 38.53 A1.45 1.45 0 0 1 31.67 36.47 Z"/>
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
    <circle class="s ac" cx="35.6" cy="34.6" r="8.7"/>
    <path d="M32.7 31.7 L38.5 37.5 M38.5 31.7 L32.7 37.5"/>
    </g>`,
  pen: { 0: [92.6, 7.2], 9: "M24 11.3 L24 2.7" },
  parts: { base: null, body: "base", top: "base", mark: null },
  motion: [
    { verb: "press", depth: 1.4, sfx: "stamp", part: "base" },
    { verb: "ring", part: "mark", pivot: [35.6, 34.6], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150 },
  ],
};
